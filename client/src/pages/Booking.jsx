import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import PageHero from '../components/sections/PageHero';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { vehiclesAPI, bookingsAPI } from '../services/api';

const Booking = () => {
  const [searchParams] = useSearchParams();
  const vehicleIdParam = searchParams.get('vehicleId');
  
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    pickupLocation: '',
    pickupDate: '',
    dropoffDate: '',
    vehicleId: vehicleIdParam || '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [vehiclesLoading, setVehiclesLoading] = useState(true);
  const [banner, setBanner] = useState({ type: null, message: '' });

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await vehiclesAPI.getAll();
        setVehicles(response.data?.data || response.data || []);
      } catch (error) {
        console.error('Error fetching vehicles:', error);
        setVehicles([]);
      } finally {
        setVehiclesLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  // Update vehicleId when param changes
  useEffect(() => {
    if (vehicleIdParam) {
      setFormData(prev => ({ ...prev, vehicleId: vehicleIdParam }));
    }
  }, [vehicleIdParam]);

  // Clear banner when user types
  useEffect(() => {
    if (Object.keys(formData).some(key => formData[key])) {
      setBanner({ type: null, message: '' });
    }
  }, [formData]);

  // Auto-hide banner after 3 seconds
  useEffect(() => {
    if (banner.type) {
      const timer = setTimeout(() => {
        setBanner({ type: null, message: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [banner]);

  const validateField = (name, value) => {
    const newErrors = { ...errors };
    
    switch (name) {
      case 'fullName':
        if (!value.trim()) {
          newErrors.fullName = 'Full name is required';
        } else if (value.trim().length < 3) {
          newErrors.fullName = 'Full name must be at least 3 characters';
        } else {
          delete newErrors.fullName;
        }
        break;
      case 'phone':
        if (!value.trim()) {
          newErrors.phone = 'Phone number is required';
        } else if (!/^(\+94|0)?[0-9]{9}$|^[0-9]{9,15}$/.test(value.trim())) {
          newErrors.phone = 'Invalid phone number format (9-15 digits)';
        } else {
          delete newErrors.phone;
        }
        break;
      case 'email':
        if (!value.trim()) {
          newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
          newErrors.email = 'Invalid email format';
        } else {
          delete newErrors.email;
        }
        break;
      case 'pickupLocation':
        if (!value.trim()) {
          newErrors.pickupLocation = 'Pickup location is required';
        } else {
          delete newErrors.pickupLocation;
        }
        break;
      case 'pickupDate':
        if (!value) {
          newErrors.pickupDate = 'Pickup date is required';
        } else {
          const pickupDate = new Date(value);
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          if (pickupDate < today) {
            newErrors.pickupDate = 'Pickup date must be today or in the future';
          } else {
            delete newErrors.pickupDate;
            // Revalidate dropoff date if pickup date changes
            if (formData.dropoffDate) {
              validateField('dropoffDate', formData.dropoffDate);
            }
          }
        }
        break;
      case 'dropoffDate':
        if (!value) {
          newErrors.dropoffDate = 'Dropoff date is required';
        } else if (formData.pickupDate) {
          const dropoffDate = new Date(value);
          const pickupDate = new Date(formData.pickupDate);
          if (dropoffDate <= pickupDate) {
            newErrors.dropoffDate = 'Dropoff date must be after pickup date';
          } else {
            delete newErrors.dropoffDate;
          }
        } else {
          delete newErrors.dropoffDate;
        }
        break;
      case 'notes':
        if (value && value.length > 500) {
          newErrors.notes = 'Notes must be 500 characters or less';
        } else {
          delete newErrors.notes;
        }
        break;
      default:
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Validate on change
    validateField(name, value);
  };

  const validateForm = () => {
    const fields = ['fullName', 'phone', 'email', 'pickupLocation', 'pickupDate', 'dropoffDate'];
    let isValid = true;
    
    fields.forEach(field => {
      if (!validateField(field, formData[field])) {
        isValid = false;
      }
    });
    
    if (formData.notes) {
      validateField('notes', formData.notes);
    }
    
    return isValid && Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBanner({ type: null, message: '' });
    
    if (!validateForm()) {
      setBanner({ type: 'error', message: 'Please fix the errors in the form' });
      return;
    }

    setLoading(true);
    try {
      await bookingsAPI.create(formData);
      setBanner({ type: 'success', message: 'Booking request submitted successfully!' });
      toast.success('Booking request submitted successfully!');
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        pickupLocation: '',
        pickupDate: '',
        dropoffDate: '',
        vehicleId: '',
        notes: '',
      });
      setErrors({});
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to submit booking';
      const errorDetails = error.response?.data?.details;
      
      if (errorDetails && Array.isArray(errorDetails)) {
        const fieldErrors = {};
        errorDetails.forEach(detail => {
          if (detail.path && detail.path.length > 0) {
            fieldErrors[detail.path[0]] = detail.message;
          }
        });
        setErrors(fieldErrors);
      }
      
      setBanner({ type: 'error', message: errorMessage });
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = Object.keys(errors).length === 0 && 
    formData.fullName.trim().length >= 3 &&
    formData.phone.trim() &&
    formData.email.trim() &&
    formData.pickupLocation.trim() &&
    formData.pickupDate &&
    formData.dropoffDate;

  return (
    <>
      <PageHero
        title="Booking Request"
        subtitle="Fill out the form below to request a vehicle rental"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Booking' },
        ]}
      />
      <div className="py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card variant="elevated" className="p-8">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Book Your Vehicle</h2>
            
            {/* Banner */}
            {banner.type && (
              <div
                className={`mb-6 p-4 rounded-lg ${
                  banner.type === 'success'
                    ? 'bg-green-100 text-green-800 border border-green-300'
                    : 'bg-red-100 text-red-800 border border-red-300'
                }`}
              >
                <div className="flex items-center">
                  {banner.type === 'success' ? (
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  )}
                  <span className="font-medium">{banner.message}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  onBlur={() => validateField('fullName', formData.fullName)}
                  required
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6A004F] focus:border-transparent ${
                    errors.fullName ? 'border-red-500' : ''
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={() => validateField('phone', formData.phone)}
                  required
                  placeholder="e.g., 0771234567 or +94771234567"
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6A004F] focus:border-transparent ${
                    errors.phone ? 'border-red-500' : ''
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={() => validateField('email', formData.email)}
                  required
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6A004F] focus:border-transparent ${
                    errors.email ? 'border-red-500' : ''
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Pickup Location *</label>
                <input
                  type="text"
                  name="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  onBlur={() => validateField('pickupLocation', formData.pickupLocation)}
                  required
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6A004F] focus:border-transparent ${
                    errors.pickupLocation ? 'border-red-500' : ''
                  }`}
                />
                {errors.pickupLocation && (
                  <p className="mt-1 text-sm text-red-600">{errors.pickupLocation}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Pickup Date *</label>
                  <input
                    type="date"
                    name="pickupDate"
                    value={formData.pickupDate}
                    onChange={handleChange}
                    onBlur={() => validateField('pickupDate', formData.pickupDate)}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6A004F] focus:border-transparent ${
                      errors.pickupDate ? 'border-red-500' : ''
                    }`}
                  />
                  {errors.pickupDate && (
                    <p className="mt-1 text-sm text-red-600">{errors.pickupDate}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Dropoff Date *</label>
                  <input
                    type="date"
                    name="dropoffDate"
                    value={formData.dropoffDate}
                    onChange={handleChange}
                    onBlur={() => validateField('dropoffDate', formData.dropoffDate)}
                    required
                    min={formData.pickupDate || new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6A004F] focus:border-transparent ${
                      errors.dropoffDate ? 'border-red-500' : ''
                    }`}
                  />
                  {errors.dropoffDate && (
                    <p className="mt-1 text-sm text-red-600">{errors.dropoffDate}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Vehicle (Optional)</label>
                {vehiclesLoading ? (
                  <div className="text-gray-500">Loading vehicles...</div>
                ) : (
                  <select
                    name="vehicleId"
                    value={formData.vehicleId}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6A004F] focus:border-transparent"
                  >
                    <option value="">Select a vehicle (optional)</option>
                    {vehicles.map((vehicle) => (
                      <option key={vehicle._id} value={vehicle._id}>
                        {vehicle.name} - {vehicle.pricePerDay}/day
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Additional Notes {formData.notes.length > 0 && `(${formData.notes.length}/500)`}
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  onBlur={() => validateField('notes', formData.notes)}
                  rows="4"
                  maxLength={500}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6A004F] focus:border-transparent ${
                    errors.notes ? 'border-red-500' : ''
                  }`}
                />
                {errors.notes && (
                  <p className="mt-1 text-sm text-red-600">{errors.notes}</p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={loading || !isFormValid}
                className="w-full"
              >
                {loading ? 'Submitting...' : 'Submit Booking Request'}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
};

export default Booking;
