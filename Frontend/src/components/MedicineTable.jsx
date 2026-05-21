function getDaysUntilExpiry(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const datePart = String(dateString).split('T')[0];
  const [year, month, day] = datePart.split('-').map(Number);
  const expiry = new Date(year, month - 1, day);
  expiry.setHours(0, 0, 0, 0);

  return Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
}

function getRowAlertClass(medicine) {
  const daysUntilExpiry = getDaysUntilExpiry(medicine.expiryDate);

  if (daysUntilExpiry < 30) {
    return 'medicine-row-expiry';
  }

  if (Number(medicine.quantity) < 10) {
    return 'medicine-row-low-stock';
  }

  return '';
}

function MedicineTable({ medicines, onSellClick }) {
  const formatDate = (dateString) => {
    const datePart = String(dateString).split('T')[0];
    const [year, month, day] = datePart.split('-').map(Number);
    return new Date(year, month - 1, day).toLocaleDateString();
  };

  const formatPrice = (price) => Number(price).toFixed(2);

  if (medicines.length === 0) {
    return <p className="text-muted">No medicines found.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-bordered medicine-table">
        <thead className="table-dark">
          <tr>
            <th>Full Name</th>
            <th>Expiry Date</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Brand</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {medicines.map((medicine) => (
            <tr key={medicine.id} className={getRowAlertClass(medicine)}>
              <td>{medicine.fullName}</td>
              <td>{formatDate(medicine.expiryDate)}</td>
              <td>{medicine.quantity}</td>
              <td>{formatPrice(medicine.price)}</td>
              <td>{medicine.brand}</td>
              <td>
                <button
                  type="button"
                  className="btn btn-sm btn-success"
                  onClick={() => onSellClick(medicine)}
                  disabled={medicine.quantity <= 0}
                >
                  Sell
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MedicineTable;
