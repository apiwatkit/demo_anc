import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck, Trash2 } from "lucide-react";

import { useCart } from "../contexts/CartContext";

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

interface BuyerForm {
  nationalId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart } = useCart();

  const [buyer, setBuyer] = useState<BuyerForm>({
    nationalId: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setBuyer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("กรุณาเลือกแผนประกันก่อน");
      navigate("/");
      return;
    }

    // ขั้นตอนถัดไปจะเชื่อม Create Order API
    console.log("Buyer:", buyer);
    console.log("Cart:", cartItems);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header currentStep={2} />

      <main className="mx-auto max-w-5xl px-4 py-8">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-600"
        >
          <ArrowLeft size={16} />
          กลับไปเลือกแผนประกัน
        </button>

        <h1 className="mb-2 text-2xl font-bold text-slate-900">
          ข้อมูลผู้ซื้อและผู้เอาประกัน
        </h1>

        <p className="mb-8 text-sm text-slate-500">
          กรอกข้อมูลเพื่อดำเนินการสั่งซื้อประกันภัย
        </p>

        <form onSubmit={handleSubmit}>
          {/* Buyer Information */}
          <section className="mb-6 rounded-2xl border bg-white p-6">
            <h2 className="mb-5 text-lg font-semibold">ข้อมูลผู้ซื้อ</h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  เลขบัตรประชาชน
                </label>
                <input
                  name="nationalId"
                  value={buyer.nationalId}
                  onChange={handleChange}
                  maxLength={13}
                  required
                  className="w-full rounded-xl border px-4 py-3 text-sm"
                  placeholder="เลขบัตรประชาชน 13 หลัก"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">ชื่อ</label>
                <input
                  name="firstName"
                  value={buyer.firstName}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border px-4 py-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  นามสกุล
                </label>
                <input
                  name="lastName"
                  value={buyer.lastName}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border px-4 py-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  value={buyer.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border px-4 py-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  เบอร์โทรศัพท์
                </label>
                <input
                  name="phone"
                  value={buyer.phone}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border px-4 py-3 text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">
                  ที่อยู่จัดส่งเอกสารกรมธรรม์
                </label>
                <textarea
                  name="address"
                  value={buyer.address}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full rounded-xl border px-4 py-3 text-sm"
                  placeholder="กรอกที่อยู่จัดส่งเอกสารกรมธรรม์"
                />
              </div>
            </div>
          </section>

          {/* Selected Plans */}
          <section className="mb-6 rounded-2xl border bg-white p-6">
            <h2 className="mb-5 text-lg font-semibold">
              แผนประกันที่เลือก ({cartItems.length})
            </h2>

            {cartItems.length === 0 ? (
              <div className="py-8 text-center">
                <p className="mb-4 text-sm text-slate-500">
                  ยังไม่มีแผนประกันในตะกร้า
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  เลือกแผนประกัน
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {cartItems.map((plan) => (
                  <div
                    key={plan.id}
                    className="flex items-center justify-between gap-4 rounded-xl border p-4"
                  >
                    <div>
                      <p className="font-semibold text-slate-800">
                        {plan.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {plan.insurer.name}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(plan.id)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      aria-label="ลบแผนประกัน"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={cartItems.length === 0}
              className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              ดำเนินการต่อ
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}
