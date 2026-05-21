import { useCallback, useEffect, useMemo, useState } from 'react';
import AddMedicine from './components/AddMedicine';
import MedicineTable from './components/MedicineTable';
import SearchBar from './components/SearchBar';
import SalesModal from './components/SalesModal';
import { getMedicines, getSales } from './services/api';

function App() {
  const [medicines, setMedicines] = useState([]);
  const [sales, setSales] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [showSalesModal, setShowSalesModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [medicinesResponse, salesResponse] = await Promise.all([
        getMedicines(),
        getSales(),
      ]);
      setMedicines(medicinesResponse.data);
      setSales(salesResponse.data);
    } catch {
      setError(
        'Unable to connect to the API. In Visual Studio, press F5 to start PharmacyApi (Swagger at https://localhost:44342/swagger), then refresh this page.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredMedicines = useMemo(() => {
    if (!searchTerm.trim()) {
      return medicines;
    }

    const term = searchTerm.trim().toLowerCase();
    return medicines.filter((medicine) =>
      medicine.fullName.toLowerCase().includes(term)
    );
  }, [medicines, searchTerm]);

  const handleSellClick = (medicine) => {
    setSelectedMedicine(medicine);
    setShowSalesModal(true);
  };

  const handleSaleComplete = () => {
    loadData();
  };

  return (
    <div className="container py-4">
      <header className="mb-4">
        <h1 className="display-6">ABC Pharmacy</h1>
        <p className="text-muted mb-0">Pharmacy Management System</p>
      </header>

      {error && <div className="alert alert-danger">{error}</div>}

      <AddMedicine onMedicineAdded={loadData} />

      <div className="card mb-4">
        <div className="card-header">
          <h5 className="mb-0">Medicines</h5>
        </div>
        <div className="card-body">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            resultCount={filteredMedicines.length}
            totalCount={medicines.length}
          />
          {!loading && medicines.length > 0 && (
            <div className="alert-legend">
              <div className="alert-legend-item">
                <span
                  className="alert-legend-swatch"
                  style={{ backgroundColor: 'red' }}
                />
                <span>Expiry in less than 30 days</span>
              </div>
              <div className="alert-legend-item">
                <span
                  className="alert-legend-swatch"
                  style={{ backgroundColor: 'yellow' }}
                />
                <span>Low stock (quantity less than 10)</span>
              </div>
            </div>
          )}
          {loading ? (
            <p>Loading medicines...</p>
          ) : (
            <MedicineTable
              medicines={filteredMedicines}
              onSellClick={handleSellClick}
            />
          )}
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-header">
          <h5 className="mb-0">Sales Records</h5>
        </div>
        <div className="card-body">
          {loading ? (
            <p>Loading sales...</p>
          ) : sales.length === 0 ? (
            <p className="text-muted mb-0">No sales records yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-sm">
                <thead className="table-secondary">
                  <tr>
                    <th>ID</th>
                    <th>Medicine ID</th>
                    <th>Quantity Sold</th>
                    <th>Sale Date</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.map((sale) => (
                    <tr key={sale.id}>
                      <td>{sale.id}</td>
                      <td>{sale.medicineId}</td>
                      <td>{sale.quantitySold}</td>
                      <td>{new Date(sale.saleDate).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <SalesModal
        medicine={selectedMedicine}
        show={showSalesModal}
        onClose={() => setShowSalesModal(false)}
        onSaleComplete={handleSaleComplete}
      />
    </div>
  );
}

export default App;
