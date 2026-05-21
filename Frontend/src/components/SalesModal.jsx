import { useEffect, useState } from 'react';
import { createSale } from '../services/api';

function SalesModal({ medicine, show, onClose, onSaleComplete }) {
  const [quantitySold, setQuantitySold] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (show) {
      setQuantitySold('');
      setError('');
    }
  }, [show, medicine]);

  if (!show || !medicine) {
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const qty = parseInt(quantitySold, 10);

    if (!quantitySold || Number.isNaN(qty) || qty <= 0) {
      setError('Please enter a valid quantity sold.');
      return;
    }

    if (qty > medicine.quantity) {
      setError(`Cannot sell more than available stock (${medicine.quantity}).`);
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await createSale({
        medicineId: medicine.id,
        quantitySold: qty,
      });
      onSaleComplete();
      onClose();
    } catch (err) {
      const message =
        err.response?.data || 'Failed to complete sale. Please try again.';
      setError(typeof message === 'string' ? message : 'Failed to complete sale.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" role="dialog">
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Sell Medicine</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
                aria-label="Close"
              />
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <p>
                  <strong>{medicine.fullName}</strong> — Available: {medicine.quantity}
                </p>
                <label className="form-label">Quantity Sold</label>
                <input
                  type="number"
                  className={`form-control ${error ? 'is-invalid' : ''}`}
                  min="1"
                  max={medicine.quantity}
                  value={quantitySold}
                  onChange={(e) => {
                    setQuantitySold(e.target.value);
                    setError('');
                  }}
                />
                {error && <div className="invalid-feedback d-block">{error}</div>}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-success" disabled={submitting}>
                  {submitting ? 'Processing...' : 'Confirm Sale'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </>
  );
}

export default SalesModal;
