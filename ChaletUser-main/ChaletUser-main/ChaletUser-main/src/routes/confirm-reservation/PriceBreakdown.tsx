import { Separator } from '@/components/ui/separator';

interface PriceBreakdownProps {
  totalAmount: number;
  taxAmount: number;
  refundableDeposit: number;
  selectedAddons: Record<string, boolean>;
  addons: { id: string; name: string; price: string }[];
  currency: string;
  exchangeRate: number;
}

export function PriceBreakdown({
  totalAmount,
  taxAmount,
  refundableDeposit,
  selectedAddons,
  addons,
  currency,
  exchangeRate,
}: PriceBreakdownProps) {
  const formatPrice = (amount: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(amount * exchangeRate);

  const addonsTotal = addons.reduce(
    (total, addon) =>
      total + (selectedAddons[addon.id] ? parseInt(addon.price) : 0),
    0,
  );

  return (
    <div className="space-y-3">
      <div className="flex justify-between">
        <span>Room Cost</span>
        <span>{formatPrice(totalAmount)}</span>
      </div>
      <div className="flex justify-between">
        <span>Tax (16%)</span>
        <span>{formatPrice(taxAmount)}</span>
      </div>
      {addonsTotal > 0 && (
        <div className="flex justify-between">
          <span>Add-ons</span>
          <span>{formatPrice(addonsTotal)}</span>
        </div>
      )}
      <div className="flex justify-between">
        <span>Refundable Deposit</span>
        <span>{formatPrice(refundableDeposit)}</span>
      </div>
      <Separator />
      <div className="flex justify-between font-semibold text-lg">
        <span>Total</span>
        <span>
          {formatPrice(totalAmount + taxAmount + addonsTotal + refundableDeposit)}
        </span>
      </div>
    </div>
  );
}
