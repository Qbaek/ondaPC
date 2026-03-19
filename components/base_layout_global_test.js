import { ThemeProvider, theme, Box } from "@chakra-ui/react";
import Footer from "./footer_english_test";
import Header from "./header_english";
import React, { useState } from "react";

export default function BaseLayout({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ThemeProvider theme={theme}>
        {!isOpen && (
          <div className="idx8_modal">
            <button
              onClick={() => setIsOpen(true)}
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                backgroundColor: "#2D2E49",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              }}
            >
              <span style={{ color: "white", fontSize: "28px" }}>📦</span>
            </button>
          </div>
        )}

        {isOpen && (
          <div>
            <div className="idx8_modal_open">
              <form className="requirement-form">
                <h2 className="form-title">SEND REQUIREMENT</h2>
                <span className="close" onClick={() => setIsOpen(false)}>
                  X
                </span>

                {/* 파트 정보 섹션 */}
                <div className="part-section">
                  <div className="input-group">
                    <label htmlFor="partNumber">Part Number *</label>
                    <input
                      id="partNumber"
                      name="partNumber"
                      type="text"
                      required
                    />
                  </div>

                  <div className="input-group">
                    <label htmlFor="manufacturer">Manufacturer</label>
                    <input id="manufacturer" name="manufacturer" type="text" />
                  </div>

                  <div className="input-group">
                    <label htmlFor="quantity">Quantity *</label>
                    <input
                      id="quantity"
                      name="quantity"
                      type="number"
                      required
                    />
                  </div>

                  <div className="input-group">
                    <label htmlFor="targetPrice">Target Price</label>
                    <input id="targetPrice" name="targetPrice" type="text" />
                  </div>

                  <button type="button" className="add-part-btn">
                    + ADD PARTNUMBER
                  </button>
                </div>

                {/* 연락처/메시지 섹션 */}
                <div className="contact-section">
                  <div className="input-group">
                    <label htmlFor="company">Company *</label>
                    <input id="company" name="company" type="text" required />
                  </div>

                  <div className="input-group">
                    <label htmlFor="name">Name *</label>
                    <input id="name" name="name" type="text" required />
                  </div>

                  <div className="input-group">
                    <label htmlFor="email">E-Mail *</label>
                    <input id="email" name="email" type="email" required />
                  </div>

                  <div className="input-group">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" rows="3" />
                  </div>
                </div>

                <button type="submit" className="submit-btn">
                  Create RFQ
                </button>
              </form>
            </div>
          </div>
        )}
        <Header />
        <Box>
          <main>{children}</main>
        </Box>
        <Footer />
      </ThemeProvider>
    </>
  );
}
