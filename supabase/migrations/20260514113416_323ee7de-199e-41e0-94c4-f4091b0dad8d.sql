CREATE OR REPLACE FUNCTION public.create_order(
  p_customer_name text,
  p_phone text,
  p_address text,
  p_area text,
  p_payment_method text,
  p_coupon_code text,
  p_subtotal numeric,
  p_delivery_charge numeric,
  p_total numeric,
  p_items jsonb
)
RETURNS TABLE(id uuid, order_no text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_order_id uuid;
  v_order_no text;
  v_item jsonb;
BEGIN
  INSERT INTO public.orders (
    customer_name, phone, address, area, payment_method, coupon_code,
    subtotal, delivery_charge, total
  ) VALUES (
    p_customer_name, p_phone, p_address, p_area, p_payment_method,
    NULLIF(p_coupon_code, ''), p_subtotal, p_delivery_charge, p_total
  )
  RETURNING orders.id, orders.order_no INTO v_order_id, v_order_no;

  FOR v_item IN SELECT * FROM jsonb_array_elements(p_items)
  LOOP
    INSERT INTO public.order_items (order_id, book_id, title_bn, qty, unit_price)
    VALUES (
      v_order_id,
      (v_item->>'book_id')::uuid,
      v_item->>'title_bn',
      (v_item->>'qty')::int,
      (v_item->>'unit_price')::numeric
    );
  END LOOP;

  RETURN QUERY SELECT v_order_id, v_order_no;
END;
$$;

GRANT EXECUTE ON FUNCTION public.create_order(text,text,text,text,text,text,numeric,numeric,numeric,jsonb) TO anon, authenticated;