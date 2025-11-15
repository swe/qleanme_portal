"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import TawkChat from "./TawkChat";

export default function RightButtons(): React.JSX.Element {
  const [isBackToTopActive, setIsBackToTopActive] = useState(false);
  const [isOnBottom, setIsOnBottom] = useState(false);
  const [isCallWindowOpen, setIsCallWindowOpen] = useState(false);
  const [phoneValue, setPhoneValue] = useState<string>("");
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleScroll = useCallback(() => {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    setIsOnBottom(scrollTop + windowHeight >= documentHeight - 100);
    setIsBackToTopActive(scrollTop >= 200);
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const rightButtonsFrameClass = useMemo(() => {
    return `mil-right-buttons-frame${isOnBottom ? " mil-on-bottom" : ""}`;
  }, [isOnBottom]);

  const backToTopClass = useMemo(() => {
    return `mil-side-btn mil-back-to-top mil-hover-bri-120${isBackToTopActive ? " mil-active" : ""}`;
  }, [isBackToTopActive]);

  const supportButtonClass = useMemo(() => {
    // Chat button is always visible, not dependent on scroll
    return `mil-side-btn mil-support-btn mil-hover-bri-120 mil-active${isChatOpen ? " mil-chat-open" : ""}`;
  }, [isChatOpen]);

  const openWindowClass = useMemo(() => {
    return `mil-side-btn mil-open-window mil-hover-bri-120${isCallWindowOpen ? " mil-active" : ""}`;
  }, [isCallWindowOpen]);

  const orderCallWindowClass = useMemo(() => {
    return `mil-order-call-window${isCallWindowOpen ? " mil-active" : ""}`;
  }, [isCallWindowOpen]);

  const onBackToTop = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const onSupportClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    // Toggle chat window (open/close)
    // If opening chat, close call window
    if (!isChatOpen) {
      setIsCallWindowOpen(false);
    }
    setIsChatOpen((prev) => !prev);
  }, [isChatOpen]);

  const toggleCallWindow = useCallback(() => {
    // If opening call window, close chat
    if (!isCallWindowOpen) {
      setIsChatOpen(false);
    }
    setIsCallWindowOpen((prev) => !prev);
  }, [isCallWindowOpen]);

  const formatUsPhone = useCallback((raw: string) => {
    // Keep only digits
    const digits = raw.replace(/\D/g, "");
    // Remove leading country code if user typed it; we always render +1 prefix
    const national = digits.replace(/^1/, "").slice(0, 10);
    const area = national.slice(0, 3);
    const mid = national.slice(3, 6);
    const last = national.slice(6, 10);

    let out = "+1";
    if (area.length) {
      out += ` ${area}`;
    } else {
      out += " ";
    }
    if (mid.length) out += ` ${mid}`;
    if (last.length) out += `-${last}`;
    return out;
  }, []);

  const handlePhoneChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const next = formatUsPhone(e.target.value);
    setPhoneValue(next);
  }, [formatUsPhone]);

  const handlePhonePaste = useCallback((e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text");
    const next = formatUsPhone(text);
    setPhoneValue(next);
  }, [formatUsPhone]);

  return (
    <div className={rightButtonsFrameClass}>
      {/* Order call window - commented out */}
      {/* <div className={orderCallWindowClass}>
        <div className="mil-ocw-content">
          <div className="row mil-aic">
            <div className="col-lg-7">
              <form onSubmit={(e) => e.preventDefault()}>
                <h4 className="mil-fs-28 mil-mb-30">
                  Leave your number, <br />
                  and we&apos;ll call you back
                </h4>
                <div className="mil-input-frame mil-mb-15">
                  <input
                    type="text"
                    id="user-name-2"
                    name="user-name"
                    placeholder="Name"
                    className="mil-br-md mil-bg-m-3"
                    autoComplete="name"
                  />
                  <i className="far fa-user mil-a-2" />
                </div>
                <div className="mil-input-frame mil-mb-30">
                  <input
                    type="tel"
                    id="user-phone-2"
                    name="user-tel"
                    className="mil-phone-input mil-br-md mil-bg-m-3"
                    placeholder="+1 XXX XXX-XXXX"
                    autoComplete="tel"
                    inputMode="numeric"
                    value={phoneValue}
                    onChange={handlePhoneChange}
                    onPaste={handlePhonePaste}
                    maxLength={15}
                  />
                  <i className="far fa-solid fa-phone mil-a-2" />
                </div>
                <button
                  className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105 mil-hover-scale"
                  type="submit"
                >
                  Order a call<i className="far fa-solid fa-arrow-right mil-bg-m-1 mil-a-1" />
                </button>
              </form>
            </div>
            <div className="col-lg-5">
              <img
                src="/img/a1.jpg"
                alt="callcenter"
                className="mil-ocw-img mil-br-sm"
              />
            </div>
          </div>
        </div>
      </div> */}

      <TawkChat isOpen={isChatOpen} />

      <div className="mil-right-buttons">
        <button className={backToTopClass} aria-label="Back to top" onClick={onBackToTop}>
          {/* Up arrow icon */}
          <i className="fa-solid fa-arrow-up"></i>
        </button>

        <button className={supportButtonClass} aria-label={isChatOpen ? "Close chat" : "Open chat"} onClick={onSupportClick} />

        {/* Order call button - commented out */}
        {/* <button className={openWindowClass} aria-label="Order a call" onClick={toggleCallWindow} /> */}
      </div>
    </div>
  );
}


