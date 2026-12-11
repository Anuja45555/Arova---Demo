import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { ShopSettings } from '../types/store';

interface SettingsViewProps {
  settings: ShopSettings;
  onSaveSettings: (nextSettings: ShopSettings) => void;
}

export function SettingsView({ settings, onSaveSettings }: SettingsViewProps) {
  const [shopName, setShopName] = useState(settings.shopName);
  const [phone, setPhone] = useState(settings.phone);
  const [whatsappNumber, setWhatsappNumber] = useState(settings.whatsappNumber);
  const [address, setAddress] = useState(settings.address);
  const [deliveryCharge, setDeliveryCharge] = useState(
    String(settings.deliveryCharge)
  );
  const [freeDeliveryLimit, setFreeDeliveryLimit] = useState(
    String(settings.freeDeliveryLimit)
  );
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!shopName.trim()) {
      setError('Shop Name is required.');
      setSavedNotice(false);
      return;
    }
    const charge = Number(deliveryCharge);
    const freeLimit = Number(freeDeliveryLimit);
    if (!Number.isFinite(charge) || charge < 0) {
      setError('Delivery Charge must be 0 or greater.');
      setSavedNotice(false);
      return;
    }
    if (!Number.isFinite(freeLimit) || freeLimit < 0) {
      setError('Free Delivery Limit must be 0 or greater.');
      setSavedNotice(false);
      return;
    }

    setError(null);
    onSaveSettings({
      shopName: shopName.trim(),
      phone: phone.trim(),
      whatsappNumber: whatsappNumber.trim(),
      address: address.trim(),
      deliveryCharge: Math.round(charge),
      freeDeliveryLimit: Math.round(freeLimit),
    });
    setSavedNotice(true);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-6" noValidate>
      {error && (
        <div
          role="alert"
          className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-4 py-3"
        >
          {error}
        </div>
      )}

      {savedNotice && (
        <div
          role="status"
          className="flex items-center gap-2 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
          <span>Store settings saved successfully.</span>
        </div>
      )}

      {/* Shop Information */}
      <section className="bg-white border border-zinc-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="font-display text-base font-semibold text-[#111113]">
            Shop Details
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Store identity and customer contact channels.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="setting-shop-name"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Shop Name
            </label>
            <input
              id="setting-shop-name"
              type="text"
              value={shopName}
              onChange={(e) => {
                setShopName(e.target.value);
                setSavedNotice(false);
              }}
              className="w-full h-10 px-3 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
            />
          </div>

          <div>
            <label
              htmlFor="setting-phone"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Phone
            </label>
            <input
              id="setting-phone"
              type="text"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setSavedNotice(false);
              }}
              className="w-full h-10 px-3 text-sm font-mono-num bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
            />
          </div>

          <div>
            <label
              htmlFor="setting-whatsapp"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              WhatsApp Number
            </label>
            <input
              id="setting-whatsapp"
              type="text"
              value={whatsappNumber}
              onChange={(e) => {
                setWhatsappNumber(e.target.value);
                setSavedNotice(false);
              }}
              className="w-full h-10 px-3 text-sm font-mono-num bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="setting-address"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Address
            </label>
            <textarea
              id="setting-address"
              rows={2}
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                setSavedNotice(false);
              }}
              className="w-full p-3 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600 resize-none"
            />
          </div>
        </div>
      </section>

      {/* Delivery Configuration */}
      <section className="bg-white border border-zinc-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="font-display text-base font-semibold text-[#111113]">
            Delivery Rules
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Configure standard shipping fee and free delivery order threshold.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label
              htmlFor="setting-delivery-charge"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Delivery Charge (Rs.)
            </label>
            <input
              id="setting-delivery-charge"
              type="number"
              min="0"
              value={deliveryCharge}
              onChange={(e) => {
                setDeliveryCharge(e.target.value);
                setSavedNotice(false);
              }}
              className="w-full h-10 px-3 text-sm font-mono-num bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
            />
          </div>

          <div>
            <label
              htmlFor="setting-free-limit"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Free Delivery Limit (Rs.)
            </label>
            <input
              id="setting-free-limit"
              type="number"
              min="0"
              value={freeDeliveryLimit}
              onChange={(e) => {
                setFreeDeliveryLimit(e.target.value);
                setSavedNotice(false);
              }}
              className="w-full h-10 px-3 text-sm font-mono-num bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
            />
          </div>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          className="px-6 py-2.5 text-sm font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-lg transition-colors cursor-pointer"
        >
          Save
        </button>
      </div>
    </form>
  );
}
