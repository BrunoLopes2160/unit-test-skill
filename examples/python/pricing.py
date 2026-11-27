"""Cálculo de preço com cupom e frete. Função pura: caso mais simples de testar."""

from decimal import Decimal, ROUND_HALF_UP

COUPONS = {"BEMVINDO10": Decimal("0.10"), "VIP25": Decimal("0.25")}
FREE_SHIPPING_FROM = Decimal("200.00")
SHIPPING_FEE = Decimal("19.90")


def final_price(subtotal: Decimal, coupon: str | None = None) -> Decimal:
    if subtotal < 0:
        raise ValueError("subtotal negativo")

    discount = Decimal("0")
    if coupon:
        code = coupon.strip().upper()
        if code not in COUPONS:
            raise ValueError(f"cupom inválido: {coupon}")
        discount = subtotal * COUPONS[code]

    total = subtotal - discount
    if total < FREE_SHIPPING_FROM:
        total += SHIPPING_FEE
    return total.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
