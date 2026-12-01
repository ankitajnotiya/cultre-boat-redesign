"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CreditCard, Minus, Plus, QrCode, ShoppingBag, Truck, X } from "lucide-react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { imageUrl } from "../app/data/products";
import { useStore } from "./StoreProvider";

export default function BagDrawer() {
  const { items, bagOpen, setBagOpen, updateQuantity } = useStore();
  const [view, setView] = useState("bag");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [demoComplete, setDemoComplete] = useState(false);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const upiPreview = `upi://pay?pa=demo.invalid@invalid&pn=Cultreboat%20Demo&am=${subtotal.toFixed(2)}&cu=INR&tn=Preview%20only`;

  function closeDrawer() {
    setBagOpen(false);
    setView("bag");
    setDemoComplete(false);
  }

  return (
    <AnimatePresence>
      {bagOpen && (
        <motion.div className="drawer-layer" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && closeDrawer()} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.aside className="bag-drawer" role="dialog" aria-modal="true" aria-labelledby="bag-title" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: .28 }}>
            <div className="bag-heading">
              <div>
                <span className="eyebrow">{view === "bag" ? "A little something" : "Secure checkout preview"}</span>
                <h2 id="bag-title">{view === "bag" ? <>Your bag <span>({itemCount})</span></> : demoComplete ? "Preview complete" : "Payment"}</h2>
              </div>
              <button className="icon-button" onClick={closeDrawer} aria-label="Close bag"><X /></button>
            </div>
            {items.length ? view === "bag" ? <>
              <div className="bag-lines">{items.map((item) => <article className="bag-line" key={item.id}>
                <img src={imageUrl(item.image, 240)} alt={item.alt} />
                <div className="bag-line-copy"><Link href={`/products/${item.id}`} onClick={closeDrawer}>{item.name}</Link><span>₹{item.price.toLocaleString("en-IN")}</span><div className="quantity-control"><button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label={`Remove one ${item.name}`}><Minus /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label={`Add one ${item.name}`}><Plus /></button></div></div>
              </article>)}</div>
              <div className="bag-summary"><p><span>Subtotal</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></p><span className="bag-note">Shipping calculated at checkout.</span><button className="button button-primary bag-checkout" type="button" onClick={() => setView("payment")}>Continue to payment <ArrowRight size={16} /></button><Link href="/collections" onClick={closeDrawer}>See all pieces</Link></div>
            </> : view === "payment" ? (
              <motion.div className="checkout-content" key="payment" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .2 }}>
                <button className="checkout-back" type="button" onClick={() => setView("bag")}><ArrowLeft size={15} /> Back to bag</button>
                {!demoComplete ? <>
                  <div className="checkout-total"><span>Order total</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong><small>Shipping calculated at checkout.</small></div>
                  <span className="eyebrow payment-label">Choose a payment method</span>
                  <div className="payment-options" role="radiogroup" aria-label="Payment method">
                    <button className={`payment-option ${paymentMethod === "upi" ? "selected" : ""}`} type="button" role="radio" aria-checked={paymentMethod === "upi"} onClick={() => setPaymentMethod("upi")}><QrCode /><span><strong>UPI / QR</strong><small>Scan a demo QR code</small></span><i /></button>
                    <button className={`payment-option ${paymentMethod === "card" ? "selected" : ""}`} type="button" role="radio" aria-checked={paymentMethod === "card"} onClick={() => setPaymentMethod("card")}><CreditCard /><span><strong>Card</strong><small>Preview only, no card details</small></span><i /></button>
                    <button className={`payment-option ${paymentMethod === "cod" ? "selected" : ""}`} type="button" role="radio" aria-checked={paymentMethod === "cod"} onClick={() => setPaymentMethod("cod")}><Truck /><span><strong>Cash on delivery</strong><small>Demo option</small></span><i /></button>
                  </div>
                  {paymentMethod === "upi" ? <div className="upi-preview">
                    <QRCodeSVG value={upiPreview} size={156} level="M" includeMargin bgColor="#ffffff" fgColor="#17151d" aria-label="Non-payment demo UPI QR code" />
                    <div><strong>UPI QR preview</strong><span>Amount: ₹{subtotal.toLocaleString("en-IN")}</span></div>
                    <p>This is a demo QR only. It is not connected to a payment account and cannot accept money.</p>
                  </div> : <div className="payment-preview-note">{paymentMethod === "card" ? "Card checkout is not connected in this preview. No card information is collected." : "Cash on delivery is shown as a design preview only. No order or delivery request will be created."}</div>}
                  <button className="button button-primary demo-order-button" type="button" onClick={() => setDemoComplete(true)}>Complete demo checkout <ArrowRight size={16} /></button>
                  <p className="checkout-disclaimer">Frontend preview only — no order or payment will be processed.</p>
                </> : <div className="checkout-complete"><span><Check /></span><h3>That&apos;s the checkout preview.</h3><p>No order was placed and no payment was processed. Your bag is still here for you.</p><button className="button button-outline" type="button" onClick={() => { setDemoComplete(false); setView("bag"); }}>Return to bag</button></div>}
              </motion.div>
            ) : null : <div className="bag-empty"><ShoppingBag /><h3>Your bag is taking it slow.</h3><p>There&apos;s nothing in it just yet. Find a piece that feels like you.</p><Link className="button button-primary" href="/collections" onClick={closeDrawer}>Explore pieces</Link></div>}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
