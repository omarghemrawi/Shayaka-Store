import React, { useState, useEffect, useRef } from "react";
import "./ShowModal.css";

const ShowModal = ({ setShowModal }) => {
  const [defaultAddress, setDefaultAddress] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("");

  const dropdownRef = useRef(null);

  const cities = [
    { value: "", label: "Choose a zone...", arabic: "" },
    { value: "Akkar", label: "Akkar", arabic: "عكار" },
    { value: "Al-Batroun", label: "Al-Batroun", arabic: "البترون" },
    {
      value: "Al-Bekaa El Gharbi",
      label: "Al-Bekaa El Gharbi",
      arabic: "البقاع الغربي",
    },
    { value: "Al-Chouf", label: "Al-Chouf", arabic: "الشوف" },
    { value: "Al-Danniyeh", label: "Al-Danniyeh", arabic: "الضنية" },
    { value: "Al-Hermel", label: "Al-Hermel", arabic: "الهرمل" },
    { value: "Al-Koura", label: "Al-Koura", arabic: "الكورة" },
    { value: "Al-Matn", label: "Al-Matn", arabic: "المتن" },
    { value: "Al-Miniyeh", label: "Al-Miniyeh", arabic: "المنية" },
    { value: "Al-Nabatieh", label: "Al-Nabatieh", arabic: "النبطية" },
    { value: "Aley", label: "Aley", arabic: "عاليه" },
    { value: "Baabda", label: "Baabda", arabic: "بعبدا" },
    { value: "Baalbek", label: "Baalbek", arabic: "بعلبك" },
    { value: "Bcharri", label: "Bcharri", arabic: "بشري" },
    { value: "Beirut", label: "Beirut", arabic: "بيروت" },
    { value: "Bent Jbeil", label: "Bent Jbeil", arabic: "بنت جبيل" },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const selectedZone = cities.find((zone) => zone.value === selected);

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Add New Address</h3>

          <button
            type="button"
            className="close-btn"
            onClick={() => setShowModal(false)}
          >
            ✕
          </button>
        </div>

        <form className="address-form">
          <div className="form-group">
            {/* Address Details */}
            <div className="address-details">
              <div className="row">
                <label htmlFor="address">Full Address</label>
                <input type="text" name="address" id="address" />
              </div>

              <div className="row">
                <label htmlFor="additional">Additional Details</label>
                <input type="text" name="additional" id="additional" />
              </div>

              <div className="row">
                <label>City</label>

                <div className="custom-select" ref={dropdownRef}>
                  <div
                    className={`custom-select-trigger ${isOpen ? "open" : ""}`}
                    onClick={() => setIsOpen(!isOpen)}
                  >
                    <span>{selectedZone?.label || "Choose a zone..."}</span>

                    <span className="custom-select-arrow">▼</span>
                  </div>

                  {isOpen && (
                    <div className="custom-select-options">
                      {cities
                        .filter((zone) => zone.value !== "")
                        .map((zone) => (
                          <div
                            key={zone.value}
                            className={`custom-select-option ${
                              selected === zone.value ? "selected" : ""
                            }`}
                            onClick={() => {
                              setSelected(zone.value);
                              setIsOpen(false);
                            }}
                          >
                            <span>{zone.label}</span>

                            {zone.arabic && (
                              <span className="arabic-label">
                                {zone.arabic}
                              </span>
                            )}
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="row">
                <label htmlFor="map">Add Map Address</label>
                <input type="text" name="map" id="map" />
              </div>
            </div>

            {/* Personal Information */}
            <div className="info-details">
              <div className="row">
                <label htmlFor="firstName">First Name</label>
                <input type="text" name="firstName" id="firstName" />
              </div>

              <div className="row">
                <label htmlFor="lastName">Last Name</label>
                <input type="text" name="lastName" id="lastName" />
              </div>

              <div className="row">
                <label htmlFor="mobileNumber">Mobile Number</label>
                <input type="tel" name="mobileNumber" id="mobileNumber" />
              </div>

              <div className="row default-address">
                <div className="defaultAddresslabels">
                  <p>Default Address</p>
                  <p>Set this as your primary delivery address</p>
                </div>

                <button
                  type="button"
                  className={`switch-button ${defaultAddress ? "active" : ""}`}
                  onClick={() => setDefaultAddress(!defaultAddress)}
                  aria-pressed={defaultAddress}
                >
                  <span className="switch-circle"></span>
                </button>
              </div>
            </div>
          </div>

          <button type="submit">Save Changes</button>
        </form>
      </div>
    </div>
  );
};

export default ShowModal;
