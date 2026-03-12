import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { vehiclesAPI } from '../../services/api';
import { formatPrice } from '../../utils/format';

const VehiclesManager = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    model: '',
    category: 'Luxury',
    year: '',
    pricePerDay: '',
    transmission: 'Auto',
    fuelType: 'Petrol',
    seats: '',
    features: '',
    isAvailable: true,
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const normalizeVehicle = (v) => ({
    ...v,
    // ✅ force boolean
    isAvailable: v.isAvailable === true || v.isAvailable === 'true',
  });

  const fetchVehicles = async () => {
    try {
      const response = await vehiclesAPI.getAll();
      const list = response?.data?.data || [];
      setVehicles(list.map(normalizeVehicle));
    } catch (error) {
      toast.error('Failed to fetch vehicles');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formDataToSend = new FormData();

      // Append normal fields (skip isAvailable -> handled separately)
      Object.keys(formData).forEach((key) => {
        if (key === 'isAvailable') return;

        if (
          formData[key] !== '' &&
          formData[key] !== null &&
          formData[key] !== undefined
        ) {
          formDataToSend.append(key, formData[key]);
        }
      });

      // ✅ Fix isAvailable: always send as "true"/"false"
      formDataToSend.set('isAvailable', formData.isAvailable ? 'true' : 'false');

      // ✅ FIX features -> send JSON string
      if (formData.features) {
        const arr = formData.features
          .split(',')
          .map((f) => f.trim())
          .filter(Boolean);

        formDataToSend.set('features', JSON.stringify(arr));
      }

      // ✅ image field name must be "image"
      if (imageFile) {
        formDataToSend.append('image', imageFile);
      }

      if (editingVehicle) {
        await vehiclesAPI.update(editingVehicle._id, formDataToSend);
        toast.success('Vehicle updated successfully');
      } else {
        await vehiclesAPI.create(formDataToSend);
        toast.success('Vehicle created successfully');
      }

      handleCloseModal();
      fetchVehicles();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save vehicle');
    }
  };

  const handleEdit = (vehicle) => {
    const normalized = normalizeVehicle(vehicle);

    setEditingVehicle(normalized);
    setFormData({
      name: normalized.name,
      brand: normalized.brand || '',
      model: normalized.model || '',
      category: normalized.category || 'Luxury',
      year: normalized.year || '',
      pricePerDay: normalized.pricePerDay,
      transmission: normalized.transmission,
      fuelType: normalized.fuelType,
      seats: normalized.seats || '',
      features: normalized.features ? normalized.features.join(', ') : '',
      isAvailable: normalized.isAvailable,
    });

    setImageFile(null);

    // ✅ GridFS preview
    setImagePreview(
      normalized.imageFileId
        ? `${import.meta.env.VITE_API_URL}/api/vehicles/${normalized._id}/image`
        : null
    );

    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) return;

    try {
      await vehiclesAPI.delete(id);
      toast.success('Vehicle deleted successfully');
      fetchVehicles();
    } catch (error) {
      toast.error('Failed to delete vehicle');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingVehicle(null);
    setFormData({
      name: '',
      brand: '',
      model: '',
      category: 'Luxury',
      year: '',
      pricePerDay: '',
      transmission: 'Auto',
      fuelType: 'Petrol',
      seats: '',
      features: '',
      isAvailable: true,
    });
    setImageFile(null);
    setImagePreview(null);
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Vehicles Management</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          Add Vehicle
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map((vehicle) => (
          <div key={vehicle._id} className="bg-white rounded-lg shadow overflow-hidden">
            {vehicle.imageFileId && (
              <img
                src={`${import.meta.env.VITE_API_URL}/api/vehicles/${vehicle._id}/image`}
                alt={vehicle.name}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            )}
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2">{vehicle.name}</h3>
              <p className="text-gray-600 mb-2">
                {vehicle.brand} {vehicle.model}
              </p>

              {vehicle.category && (
                <p className="text-sm text-gray-500 mb-2">
                  Category: <span className="font-semibold">{vehicle.category}</span>
                </p>
              )}

              <p className="text-lg font-bold text-primary-600 mb-4">
                {formatPrice(vehicle.pricePerDay)}/day
              </p>

              <div className="flex justify-between items-center">
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    vehicle.isAvailable
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {vehicle.isAvailable ? 'Available' : 'Unavailable'}
                </span>

                <div>
                  <button
                    onClick={() => handleEdit(vehicle)}
                    className="text-primary-600 hover:text-primary-900 mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(vehicle._id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full my-8">
            <h3 className="text-2xl font-bold mb-4">
              {editingVehicle ? 'Edit Vehicle' : 'Add Vehicle'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Brand</label>
                  <input
                    type="text"
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Model</label>
                  <input
                    type="text"
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="Luxury">Luxury</option>
                    <option value="Offroad">Offroad</option>
                    <option value="Vintage">Vintage</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Year</label>
                  <input
                    type="number"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
                <div />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Price Per Day *
                  </label>
                  <input
                    type="number"
                    name="pricePerDay"
                    value={formData.pricePerDay}
                    onChange={handleChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Seats</label>
                  <input
                    type="number"
                    name="seats"
                    value={formData.seats}
                    onChange={handleChange}
                    min="1"
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Transmission *
                  </label>
                  <select
                    name="transmission"
                    value={formData.transmission}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Fuel Type *
                  </label>
                  <select
                    name="fuelType"
                    value={formData.fuelType}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Electric">Electric</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Features (comma-separated)
                </label>
                <input
                  type="text"
                  name="features"
                  value={formData.features}
                  onChange={handleChange}
                  placeholder="GPS, Bluetooth, Backup Camera"
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Image</label>
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="w-full px-3 py-2 border rounded-lg"
                />
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="mt-2 w-32 h-32 object-cover rounded"
                  />
                )}
              </div>

              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="isAvailable"
                    checked={formData.isAvailable}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span>Available</span>
                </label>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  {editingVehicle ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default VehiclesManager;
