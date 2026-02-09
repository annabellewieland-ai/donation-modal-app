import { useState } from 'react';
import DonationModal from './DonationModal';
import './App.css';

/**
 * Main App component demonstrating the Donation Modal
 */
function App() {
  // State to control whether the modal is visible
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // State to track the last donation amount (for demonstration)
  const [lastDonation, setLastDonation] = useState<number | null>(null);

  /**
   * Handles when user confirms a donation
   * In a real app, this would send the amount to your backend
   */
  const handleDonationAdded = (amount: number): void => {
    console.log(`Donation of £${amount} added!`);
    setLastDonation(amount);
    setIsModalOpen(false);

    // In a real application, you would:
    // - Call your payment API
    // - Update your database
    // - Show a confirmation message
    // - Redirect to payment page
  };

  /**
   * Handles when user closes or skips the modal
   */
  const handleModalClose = (): void => {
    console.log('Donation modal closed');
    setIsModalOpen(false);
  };

  return (
    <div className="app-container">
      <div className="app-content">
        <h1>Charity Donation Modal Demo</h1>
        <p className="app-description">
          Click the button below to open the donation modal and interact with it.
        </p>

        {/* Button to open the donation modal */}
        <button
          className="open-modal-button"
          onClick={() => setIsModalOpen(true)}
        >
          Make a Donation
        </button>

        {/* Show last donation amount if one was made */}
        {lastDonation !== null && (
          <div className="donation-confirmation">
            ✅ Thank you for your donation of £{lastDonation.toFixed(2)}!
          </div>
        )}

        {/* Instructions */}
        <div className="instructions">
          <h2>Try These Interactions:</h2>
          <ul>
            <li>Click a preset amount (£5, £10, £20, £50) - watch it highlight</li>
            <li>Type a custom amount - see preset buttons deselect</li>
            <li>Try clicking "Add Donation" without selecting anything - see the error</li>
            <li>Notice the button is disabled until you select an amount</li>
            <li>Click outside the modal or the X button to close</li>
          </ul>
        </div>
      </div>

      {/* Render the donation modal when isModalOpen is true */}
      {isModalOpen && (
        <DonationModal
          onAddDonation={handleDonationAdded}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
}

export default App;
