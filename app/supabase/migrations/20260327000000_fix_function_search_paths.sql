-- Pin search_path on all public functions flagged by the Supabase security linter.
-- Prevents search_path injection attacks. No behaviour change — all referenced
-- objects already live in public or pg_catalog.

CREATE OR REPLACE FUNCTION public.get_ready_notification_batches()
RETURNS TABLE (batch_id UUID, prompt_id UUID)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public, pg_catalog
AS $$
  SELECT DISTINCT r.batch_id, r.prompt_id
  FROM runs r
  JOIN prompts p   ON p.id  = r.prompt_id
  JOIN profiles pr ON pr.id = p.user_id
  WHERE r.batch_id IS NOT NULL
    AND pr.notify_on_completion = true
    -- batch not yet claimed
    AND NOT EXISTS (
      SELECT 1 FROM run_notifications rn WHERE rn.batch_id = r.batch_id
    )
    -- every run in this batch has been judged
    AND NOT EXISTS (
      SELECT 1 FROM runs r2
      WHERE r2.batch_id = r.batch_id
        AND r2.judged_at IS NULL
    );
$$;

CREATE OR REPLACE FUNCTION public.get_plan_monthly_credits(p_plan TEXT)
RETURNS INT
LANGUAGE sql
IMMUTABLE
SET search_path = public, pg_catalog
AS $$
  SELECT CASE p_plan
    WHEN 'enterprise' THEN 1000
    WHEN 'pro' THEN 10
    ELSE 5
  END;
$$;

CREATE OR REPLACE FUNCTION public.get_effective_credit_limit(
  p_plan TEXT,
  p_referral_bonus_credits INT
)
RETURNS INT
LANGUAGE sql
IMMUTABLE
SET search_path = public, pg_catalog
AS $$
  SELECT public.get_plan_monthly_credits(p_plan) + LEAST(
    GREATEST(COALESCE(p_referral_bonus_credits, 0), 0),
    GREATEST(0, 100 - public.get_plan_monthly_credits(p_plan))
  );
$$;

CREATE OR REPLACE FUNCTION public.get_monthly_anniversary_anchor(
  p_created_at TIMESTAMPTZ,
  p_reference TIMESTAMPTZ DEFAULT now()
)
RETURNS TIMESTAMPTZ
LANGUAGE plpgsql
STABLE
SET search_path = public, pg_catalog
AS $$
DECLARE
  v_months_since INT;
  v_anchor TIMESTAMPTZ;
BEGIN
  IF p_reference <= p_created_at THEN
    RETURN p_created_at;
  END IF;

  v_months_since :=
    (DATE_PART('year', age(p_reference, p_created_at))::INT * 12) +
    DATE_PART('month', age(p_reference, p_created_at))::INT;

  v_anchor := p_created_at + make_interval(months => v_months_since);

  IF v_anchor > p_reference THEN
    v_anchor := p_created_at + make_interval(months => GREATEST(v_months_since - 1, 0));
  END IF;

  WHILE v_anchor + INTERVAL '1 month' <= p_reference LOOP
    v_anchor := v_anchor + INTERVAL '1 month';
  END LOOP;

  RETURN v_anchor;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_free_credit_reset_key(
  p_created_at TIMESTAMPTZ,
  p_reference TIMESTAMPTZ DEFAULT now()
)
RETURNS TEXT
LANGUAGE sql
STABLE
SET search_path = public, pg_catalog
AS $$
  SELECT 'free:' || FLOOR(EXTRACT(EPOCH FROM public.get_monthly_anniversary_anchor(
    p_created_at,
    p_reference
  )) * 1000)::BIGINT::TEXT;
$$;
