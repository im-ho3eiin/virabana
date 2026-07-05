"use client";

import { useState } from "react";
import Container from "@/components/ui/container";

export default function ContactPage() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
        }),
      });

      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setSuccess(true);

    } catch (error) {
      alert("خطا در ارسال پیام");
    }

    setLoading(false);
  }

  return (
    <section className="py-24">
      <Container>

        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">
            تماس با ما
          </h1>
          <p className="text-neutral-600">
            برای دریافت مشاوره یا همکاری با ما در ارتباط باشید
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* contact form */}

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block text-sm mb-2">نام</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-neutral-300"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">ایمیل</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-neutral-300"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">شماره تماس</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-neutral-300"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">پیام</label>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-neutral-300"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-black text-white px-6 py-3 rounded-lg hover:bg-neutral-800 disabled:opacity-50"
            >
              {loading ? "در حال ارسال..." : "ارسال پیام"}
            </button>

            {success && (
              <p className="text-green-600 text-sm">
                پیام شما با موفقیت ارسال شد ✅
              </p>
            )}

          </form>

          {/* contact info */}

          <div className="space-y-8">

            <div>
              <h3 className="font-semibold mb-2">آدرس</h3>
              <p className="text-neutral-600">
                تهران، خیابان ولیعصر، ساختمان مهندسی نمونه
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">شماره تماس</h3>
              <p className="text-neutral-600">
                021-12345678
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">ایمیل</h3>
              <p className="text-neutral-600">
                info@company.com
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">ساعات کاری</h3>
              <p className="text-neutral-600">
                شنبه تا چهارشنبه 9 تا 17
              </p>
            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}
