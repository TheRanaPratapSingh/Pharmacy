import { useState } from 'react';
import { addMedicine } from '../services/api';

const initialForm = {
  fullName: '',
  notes: '',
  expiryDate: '',
  quantity: '',
  price: '',
  brand: '',
};

function AddMedicine({ onMedicineAdded }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    }

    if (!form.brand.trim()) {
      newErrors.brand = 'Brand is required.';
    }

    if (form.quantity === '' || Number.isNaN(Number(form.quantity))) {
      newErrors.quantity = 'Quantity must be a number.';
    }

    if (form.price === '' || Number.isNaN(Number(form.price))) {
      newErrors.price = 'Price must be a decimal.';
    }

    if (!form.expiryDate) {
      newErrors.expiryDate = 'Expiry Date is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        fullName: form.fullName.trim(),
        notes: form.notes.trim(),
        expiryDate: form.expiryDate,
        quantity: parseInt(form.quantity, 10),
        price: parseFloat(form.price),
        brand: form.brand.trim(),
      };

      await addMedicine(payload);
      setForm(initialForm);
      onMedicineAdded();
    } catch (err) {
      const message =
        err.response?.data || 'Failed to add medicine. Please try again.';
      setErrors({ submit: typeof message === 'string' ? message : 'Failed to add medicine.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header">
        <h5 className="mb-0">Add New Medicine</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                name="fullName"
                className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                value={form.fullName}
                onChange={handleChange}
              />
              {errors.fullName && (
                <div className="invalid-feedback">{errors.fullName}</div>
              )}
            </div>
            <div className="col-md-6">
              <label className="form-label">Brand *</label>
              <input
                type="text"
                name="brand"
                className={`form-control ${errors.brand ? 'is-invalid' : ''}`}
                value={form.brand}
                onChange={handleChange}
              />
              {errors.brand && (
                <div className="invalid-feedback">{errors.brand}</div>
              )}
            </div>
            <div className="col-md-6">
              <label className="form-label">Expiry Date *</label>
              <input
                type="date"
                name="expiryDate"
                className={`form-control ${errors.expiryDate ? 'is-invalid' : ''}`}
                value={form.expiryDate}
                onChange={handleChange}
              />
              {errors.expiryDate && (
                <div className="invalid-feedback">{errors.expiryDate}</div>
              )}
            </div>
            <div className="col-md-3">
              <label className="form-label">Quantity *</label>
              <input
                type="number"
                name="quantity"
                min="0"
                className={`form-control ${errors.quantity ? 'is-invalid' : ''}`}
                value={form.quantity}
                onChange={handleChange}
              />
              {errors.quantity && (
                <div className="invalid-feedback">{errors.quantity}</div>
              )}
            </div>
            <div className="col-md-3">
              <label className="form-label">Price *</label>
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                value={form.price}
                onChange={handleChange}
              />
              {errors.price && (
                <div className="invalid-feedback">{errors.price}</div>
              )}
            </div>
            <div className="col-12">
              <label className="form-label">Notes</label>
              <textarea
                name="notes"
                className="form-control"
                rows="2"
                value={form.notes}
                onChange={handleChange}
              />
            </div>
          </div>
          {errors.submit && (
            <div className="alert alert-danger mt-3 mb-0">{errors.submit}</div>
          )}
          <button
            type="submit"
            className="btn btn-primary mt-3"
            disabled={submitting}
          >
            {submitting ? 'Adding...' : 'Add Medicine'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddMedicine;
