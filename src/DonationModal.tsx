import React, { useState } from 'react';
import './DonationModal.css';

/**
 * Props for the DonationModal component
 */
interface DonationModalProps {
  /** Callback function when user confirms donation */
  onAddDonation: (amount: number) => void;
  /** Callback function when user skips or closes modal */
  onClose: () => void;
  /** Whether to show preset donation amount buttons */
  showPresetAmounts?: boolean;
  /** Whether to show custom amount input field */
  showCustomAmount?: boolean;
  /** Array of preset amounts to display (in pounds) */
  presetAmounts?: number[];
  /** Minimum donation amount allowed */
  minimumDonation?: number;
  /** Currency symbol to display */
  currencySymbol?: string;
}

/**
 * Charity Donation Modal Component
 *
 * A flexible modal that allows users to donate either by selecting preset amounts
 * or entering a custom amount. Includes validation and error handling.
 */
const DonationModal: React.FC<DonationModalProps> = ({
  onAddDonation,
  onClose,
  showPresetAmounts = true,
  showCustomAmount = true,
  presetAmounts = [5, 10, 20, 50],
  minimumDonation = 1,
  currencySymbol = '£',
}) => {
  // Track which preset amount button is selected (null if none selected)
  const [selectedPresetAmount, setSelectedPresetAmount] = useState<number | null>(null);

  // Track custom amount entered by user
  const [customAmountValue, setCustomAmountValue] = useState<string>('');

  // Track whether user has attempted to submit without selecting an amount
  const [showValidationError, setShowValidationError] = useState<boolean>(false);

  /**
   * Handles clicking a preset amount button
   * Selects the amount and clears any custom input
   */
  const handlePresetAmountClick = (amount: number): void => {
    setSelectedPresetAmount(amount);
    setCustomAmountValue(''); // Clear custom input when preset is selected
    setShowValidationError(false); // Clear any previous errors
  };

  /**
   * Handles changes to the custom amount input field
   * Clears preset selection when user types
   */
  const handleCustomAmountChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const inputValue = event.target.value;

    // Allow only numbers and decimal point
    if (inputValue === '' || /^\d*\.?\d{0,2}$/.test(inputValue)) {
      setCustomAmountValue(inputValue);
      setSelectedPresetAmount(null); // Deselect preset when typing custom amount
      setShowValidationError(false); // Clear any previous errors
    }
  };

  /**
   * Determines the current donation amount based on what's selected
   * Returns null if no valid amount is selected
   */
  const getCurrentDonationAmount = (): number | null => {
    if (selectedPresetAmount !== null) {
      return selectedPresetAmount;
    }

    if (customAmountValue !== '') {
      const parsedAmount = parseFloat(customAmountValue);
      return isNaN(parsedAmount) ? null : parsedAmount;
    }

    return null;
  };

  /**
   * Checks if the Add Donation button should be enabled
   * Button is enabled only when a valid amount is selected
   */
  const isDonationButtonEnabled = (): boolean => {
    const currentAmount = getCurrentDonationAmount();
    return currentAmount !== null && currentAmount >= minimumDonation;
  };

  /**
   * Handles clicking the Add Donation button
   * Validates selection and calls onAddDonation callback
   */
  const handleAddDonationClick = (): void => {
    const currentAmount = getCurrentDonationAmount();

    // Validation: check if amount is selected
    if (currentAmount === null) {
      setShowValidationError(true);
      return;
    }

    // Validation: check if amount meets minimum
    if (currentAmount < minimumDonation) {
      setShowValidationError(true);
      return;
    }

    // Valid donation - proceed
    onAddDonation(currentAmount);
  };

  return (
    <div className="donation-modal-overlay" onClick={onClose}>
      <div className="donation-modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button
          className="donation-modal-close-button"
          onClick={onClose}
          aria-label="Close donation modal"
        >
          ×
        </button>

        {/* Modal header */}
        <h2 className="donation-modal-title">
          Would you like to add a charity donation?
        </h2>

        {/* Information section */}
        <div className="donation-modal-info-section">
          <h3 className="donation-modal-info-title">How your donation will be used</h3>
          <p className="donation-modal-info-text">
            100% of your donation goes directly to supporting local communities in need.
            Your contribution helps provide essential services and support.
          </p>
          {/* Placeholder for illustration */}
          <div className="donation-modal-image-placeholder" aria-hidden="true"></div>
        </div>

        {/* Donation amount selection section */}
        <div className="donation-modal-amount-section">
          <h3 className="donation-modal-amount-title">
            How much would you like to donate?
          </h3>

          {/* Preset amount buttons */}
          {showPresetAmounts && (
            <div className="donation-modal-preset-amounts-container">
              <p className="donation-modal-instruction-text">Please select the amount</p>
              <div className="donation-modal-preset-buttons">
                {presetAmounts.map((amount) => (
                  <button
                    key={amount}
                    className={`donation-modal-preset-button ${
                      selectedPresetAmount === amount ? 'selected' : ''
                    }`}
                    onClick={() => handlePresetAmountClick(amount)}
                    aria-pressed={selectedPresetAmount === amount}
                  >
                    {currencySymbol}{amount}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Custom amount input */}
          {showCustomAmount && (
            <div className="donation-modal-custom-amount-container">
              <label htmlFor="custom-donation-amount" className="donation-modal-input-label">
                Donation Amount
              </label>
              <div className="donation-modal-input-wrapper">
                <span className="donation-modal-currency-symbol">{currencySymbol}</span>
                <input
                  id="custom-donation-amount"
                  type="text"
                  inputMode="decimal"
                  className="donation-modal-custom-input"
                  value={customAmountValue}
                  onChange={handleCustomAmountChange}
                  placeholder="0.00"
                  aria-label="Enter custom donation amount"
                  aria-invalid={showValidationError}
                />
              </div>
            </div>
          )}

          {/* Validation error message */}
          {showValidationError && (
            <p className="donation-modal-error-message" role="alert">
              Please select or enter a donation amount of at least {currencySymbol}{minimumDonation}.
            </p>
          )}
        </div>

        {/* Action buttons */}
        <div className="donation-modal-actions">
          <button
            className="donation-modal-skip-button"
            onClick={onClose}
          >
            Skip
          </button>
          <button
            className={`donation-modal-add-button ${
              isDonationButtonEnabled() ? '' : 'disabled'
            }`}
            onClick={handleAddDonationClick}
            disabled={!isDonationButtonEnabled()}
          >
            Add Donation
          </button>
        </div>
      </div>
    </div>
  );
};

export default DonationModal;
