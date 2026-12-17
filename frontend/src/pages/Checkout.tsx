import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Trash2, Users, Loader2 } from "lucide-react";

import { useCart } from "../contexts/CartContext";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";

import { createOrder } from "../services/ordersApi";
import type { CreateOrderRequest } from "../types/order";

interface BuyerForm {
  nationalId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
}

interface InsuredForm {
  id: string;
  nationalId: string;
  firstName: string;
  lastName: string;
  birthDate: string;
}

type InsuredByPlan = Record<number, InsuredForm[]>;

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

  const [insuredByPlan, setInsuredByPlan] = useState<InsuredByPlan>({});

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleBuyerChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setBuyer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // เพิ่มผู้เอาประกัน
  const addInsured = (planId: number) => {
    setInsuredByPlan((prev) => ({
      ...prev,
      [planId]: [
        ...(prev[planId] ?? []),
        {
          id: crypto.randomUUID(),
          nationalId: "",
          firstName: "",
          lastName: "",
          birthDate: "",
        },
      ],
    }));
  };

  // ลบผู้เอาประกัน
  const removeInsured = (planId: number, insuredId: string) => {
    setInsuredByPlan((prev) => ({
      ...prev,
      [planId]: (prev[planId] ?? []).filter((item) => item.id !== insuredId),
    }));
  };

  // แก้ไขข้อมูลผู้เอาประกัน
  const updateInsured = (
    planId: number,
    insuredId: string,
    field: keyof Omit<InsuredForm, "id">,
    value: string,
  ) => {
    setInsuredByPlan((prev) => ({
      ...prev,
      [planId]: (prev[planId] ?? []).map((item) =>
        item.id === insuredId ? { ...item, [field]: value } : item,
      ),
    }));
  };

  // ส่งคำสั่งซื้อ
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitting) return;

    setErrorMessage("");

    if (cartItems.length === 0) {
      alert("กรุณาเลือกแผนประกันก่อน");
      navigate("/");
      return;
    }

    // ตรวจสอบผู้เอาประกันแต่ละแผน
    const hasEmptyInsured = cartItems.some(
      (plan) => (insuredByPlan[plan.id] ?? []).length === 0,
    );

    if (hasEmptyInsured) {
      setErrorMessage("กรุณาเพิ่มผู้เอาประกันอย่างน้อย 1 คนในทุกแผนประกัน");
      return;
    }

    // ตรวจสอบเลขบัตรประชาชน
    const allInsured = cartItems.flatMap(
      (plan) => insuredByPlan[plan.id] ?? [],
    );

    const invalidNationalId = allInsured.some(
      (person) => !/^\d{13}$/.test(person.nationalId),
    );

    if (invalidNationalId) {
      setErrorMessage("กรุณากรอกเลขบัตรประชาชนของผู้เอาประกันให้ครบ 13 หลัก");
      return;
    }

    const payload: CreateOrderRequest = {
      buyerFirstName: buyer.firstName,
      buyerLastName: buyer.lastName,
      email: buyer.email,
      phone: buyer.phone,
      shippingAddress: buyer.address,

      items: cartItems.map((plan) => ({
        planId: plan.id,
        insuredPersons: (insuredByPlan[plan.id] ?? []).map((person) => ({
          firstName: person.firstName,
          lastName: person.lastName,
          dateOfBirth: person.birthDate,
          nationalId: person.nationalId,
        })),
      })),
    };

    try {
      setSubmitting(true);

      const order = await createOrder(payload);

      navigate("/order-summary", {
        state: { order },
      });
    } catch (error) {
      console.error("Create order error:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "เกิดข้อผิดพลาดในการสร้างคำสั่งซื้อ",
      );
    } finally {
      setSubmitting(false);
    }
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
                  onChange={(e) =>
                    setBuyer((prev) => ({
                      ...prev,
                      nationalId: e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 13),
                    }))
                  }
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
                  onChange={handleBuyerChange}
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
                  onChange={handleBuyerChange}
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
                  onChange={handleBuyerChange}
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
                  onChange={handleBuyerChange}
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
                  onChange={handleBuyerChange}
                  rows={4}
                  required
                  className="w-full rounded-xl border px-4 py-3 text-sm"
                  placeholder="กรอกที่อยู่จัดส่งเอกสารกรมธรรม์"
                />
              </div>
            </div>
          </section>

          {/* Plans and Insured */}
          <section className="mb-6">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
              แผนประกันและข้อมูลผู้เอาประกัน
            </h2>

            {cartItems.length === 0 ? (
              <div className="rounded-2xl border bg-white p-8 text-center">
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
              <div className="space-y-5">
                {cartItems.map((plan, index) => {
                  const insuredList = insuredByPlan[plan.id] ?? [];

                  return (
                    <div
                      key={plan.id}
                      className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-slate-50 p-5">
                        <div>
                          <p className="text-xs font-semibold text-brand-600">
                            PLAN {index + 1}
                          </p>

                          <h3 className="mt-1 font-bold text-slate-900">
                            {plan.name}
                          </h3>

                          <p className="mt-1 text-xs text-slate-500">
                            {plan.insurer.name}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            removeFromCart(plan.id);

                            setInsuredByPlan((prev) => {
                              const next = { ...prev };
                              delete next[plan.id];
                              return next;
                            });
                          }}
                          className="flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-red-500 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                          ลบแผนประกัน
                        </button>
                      </div>

                      <div className="p-5">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <Users size={18} className="text-brand-600" />

                              <h4 className="font-semibold text-slate-800">
                                ผู้เอาประกัน
                              </h4>
                            </div>

                            <p className="mt-1 text-xs text-slate-500">
                              จำนวน {insuredList.length} คน
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => addInsured(plan.id)}
                            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                          >
                            <Plus size={16} />
                            เพิ่มผู้เอาประกัน
                          </button>
                        </div>

                        {insuredList.length === 0 ? (
                          <div className="rounded-xl border border-dashed border-slate-300 px-4 py-8 text-center">
                            <Users
                              size={26}
                              className="mx-auto mb-2 text-slate-300"
                            />

                            <p className="text-sm text-slate-500">
                              ยังไม่มีข้อมูลผู้เอาประกัน
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              กดปุ่มเพิ่มผู้เอาประกันเพื่อกรอกข้อมูล
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {insuredList.map((insured, insuredIndex) => (
                              <div
                                key={insured.id}
                                className="rounded-xl border border-slate-200 p-4"
                              >
                                <div className="mb-4 flex items-center justify-between">
                                  <h5 className="text-sm font-semibold text-slate-800">
                                    ผู้เอาประกันคนที่ {insuredIndex + 1}
                                  </h5>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeInsured(plan.id, insured.id)
                                    }
                                    className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50"
                                  >
                                    <Trash2 size={14} />
                                    ลบ
                                  </button>
                                </div>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                  <div>
                                    <label className="mb-2 block text-sm font-medium">
                                      เลขบัตรประชาชน
                                    </label>

                                    <input
                                      value={insured.nationalId}
                                      onChange={(e) =>
                                        updateInsured(
                                          plan.id,
                                          insured.id,
                                          "nationalId",
                                          e.target.value
                                            .replace(/\D/g, "")
                                            .slice(0, 13),
                                        )
                                      }
                                      maxLength={13}
                                      required
                                      className="w-full rounded-xl border px-4 py-3 text-sm"
                                      placeholder="เลขบัตรประชาชน 13 หลัก"
                                    />
                                  </div>

                                  <div>
                                    <label className="mb-2 block text-sm font-medium">
                                      ชื่อ
                                    </label>

                                    <input
                                      value={insured.firstName}
                                      onChange={(e) =>
                                        updateInsured(
                                          plan.id,
                                          insured.id,
                                          "firstName",
                                          e.target.value,
                                        )
                                      }
                                      required
                                      className="w-full rounded-xl border px-4 py-3 text-sm"
                                      placeholder="ชื่อ"
                                    />
                                  </div>

                                  <div>
                                    <label className="mb-2 block text-sm font-medium">
                                      นามสกุล
                                    </label>

                                    <input
                                      value={insured.lastName}
                                      onChange={(e) =>
                                        updateInsured(
                                          plan.id,
                                          insured.id,
                                          "lastName",
                                          e.target.value,
                                        )
                                      }
                                      required
                                      className="w-full rounded-xl border px-4 py-3 text-sm"
                                      placeholder="นามสกุล"
                                    />
                                  </div>

                                  <div>
                                    <label className="mb-2 block text-sm font-medium">
                                      วันเกิด
                                    </label>

                                    <input
                                      type="date"
                                      value={insured.birthDate}
                                      onChange={(e) =>
                                        updateInsured(
                                          plan.id,
                                          insured.id,
                                          "birthDate",
                                          e.target.value,
                                        )
                                      }
                                      required
                                      className="w-full rounded-xl border px-4 py-3 text-sm"
                                    />
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Error Message */}
          {errorMessage && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {errorMessage}
            </div>
          )}

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={cartItems.length === 0 || submitting}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  กำลังบันทึกคำสั่งซื้อ...
                </>
              ) : (
                "ยืนยันข้อมูลและดำเนินการต่อ"
              )}
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}
