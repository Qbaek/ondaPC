// MenuOverlay.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

function MenuOverlay({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="nav-section"
        >
          <div className="nav-overlay">
            <ul className="nav-list">
              <li>
                <span className="nav-text">Who We Are</span>
                <span className="nav-num">1</span>
              </li>
              <li>
                <span className="nav-text">Our History</span>
                <span className="nav-num">2</span>
              </li>
              <li>
                <span className="nav-text">Our Portfolio</span>
                <span className="nav-num">3</span>
              </li>
              <li>
                <span className="nav-text">Legacy</span>
                <span className="nav-num">4</span>
              </li>
              <li>
                <span className="nav-text">In the News</span>
                <span className="nav-num">5</span>
              </li>
              <li>
                <span className="nav-text">We Buy Land</span>
                <span className="nav-num">6</span>
              </li>
              <li>
                <span className="nav-text">Careers</span>
                <span className="nav-num">7</span>
              </li>
              <li>
                <span className="nav-text">Contact</span>
                <span className="nav-num">8</span>
              </li>
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export default MenuOverlay;
