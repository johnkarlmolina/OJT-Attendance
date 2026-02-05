import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

interface ProfileProps {
  theme: 'light' | 'dark';
}

const Profile: React.FC<ProfileProps> = ({ theme }) => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    department: '',
    position: '',
    employeeId: '',
    phone: '',
  });
  const [photoUrl, setPhotoUrl] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Load profile data on mount
  useEffect(() => {
    const loadProfile = async () => {
      const userId = localStorage.getItem('userId');
      console.log('User ID from localStorage:', userId);
      if (!userId) {
        console.log('No userId found in localStorage');
        return;
      }

      try {
        const response = await fetch(`http://localhost/ojt-attendance/backend/get_profile.php?user_id=${userId}`);
        const data = await response.json();
        console.log('Profile data loaded:', data);
        
        if (data.success && data.profile) {
          setProfile({
            name: data.profile.full_name || '',
            email: data.profile.email || '',
            department: data.profile.department || '',
            position: data.profile.position || '',
            employeeId: data.profile.student_id || '',
            phone: data.profile.phone || '',
          });
          if (data.profile.photo_url) {
            setPhotoUrl(data.profile.photo_url.startsWith('http') 
              ? data.profile.photo_url 
              : `http://localhost/${data.profile.photo_url}`);
          }
        }
      } catch (error) {
        console.error('Error loading profile:', error);
      }
    };

    loadProfile();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const userId = localStorage.getItem('userId');
    console.log('Submitting profile with userId:', userId);
    
    if (!userId) {
      Swal.fire({
        icon: 'error',
        title: 'Not Logged In',
        text: 'Please login to update your profile.',
      });
      setLoading(false);
      return;
    }

    const payload = {
      user_id: parseInt(userId),
      full_name: profile.name,
      email: profile.email,
      phone: profile.phone,
      department: profile.department,
      position: profile.position,
      student_id: profile.employeeId,
    };
    
    console.log('Sending payload:', payload);

    try {
      const response = await fetch('http://localhost/ojt-attendance/backend/update_profile.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);
      
      if (data.success) {
        setIsEditing(false);
        Swal.fire({
          icon: 'success',
          title: 'Profile Updated!',
          text: 'Your profile has been successfully updated.',
          timer: 2000,
          showConfirmButton: false
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Update Failed',
          text: data.message || 'Could not update profile',
        });
        console.error('Update failed:', data.message);
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Connection Error',
        text: 'Please check if XAMPP is running.',
      });
      console.error('Fetch Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const userId = localStorage.getItem('userId');
    if (!userId) {
      Swal.fire({
        icon: 'error',
        title: 'Not Logged In',
        text: 'Please login to upload photo.',
      });
      return;
    }

    // Show preview immediately
    const reader = new FileReader();
    reader.onloadend = () => {
      setPhotoUrl(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Upload to server
    setLoading(true);
    const formData = new FormData();
    formData.append('photo', file);
    formData.append('user_id', userId);

    try {
      const response = await fetch('http://localhost/ojt-attendance/backend/upload_photo.php', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (data.success) {
        setPhotoUrl(data.photo_url);
        Swal.fire({
          icon: 'success',
          title: 'Photo Uploaded!',
          text: 'Your profile photo has been updated.',
          timer: 2000,
          showConfirmButton: false
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Upload Failed',
          text: data.message || 'Could not upload photo',
        });
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Upload Error',
        text: 'Failed to upload photo. Please try again.',
      });
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full w-full overflow-auto">
      <div className="p-4 md:p-6">
        <h1 className={`text-3xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Profile</h1>
        <p className={`mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Manage your personal information</p>

        {!isEditing ? (
          // View Mode
          <>
            {/* Profile Information Card */}
            <div className={`p-6 rounded-lg shadow-md mb-6 ${theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
              <h2 className={`text-lg font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Profile Information</h2>
              <p className={`text-sm mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Your personal and employment information</p>
              
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex flex-col items-center md:items-start">
                  <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center mb-4 overflow-hidden">
                    {photoUrl ? (
                      <img src={photoUrl} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-4xl text-white font-bold">
                        {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
                      </span>
                    )}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                  <button 
                    type="button"
                    onClick={handlePhotoClick}
                    disabled={loading}
                    className={`px-4 py-2 text-sm border rounded-md transition ${
                      theme === 'dark' 
                        ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' 
                        : 'bg-gray-100 border-gray-300 hover:bg-gray-200'
                    } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {loading ? 'Uploading...' : 'Change Photo'}
                  </button>
                  <button 
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="mt-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                  >
                    Edit Your Profile
                  </button>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className={`text-sm mb-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Full Name</p>
                    <p className={`text-base font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {profile.name || 'Not set'}
                    </p>
                  </div>
                  <div>
                    <p className={`text-sm mb-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Employee ID</p>
                    <p className={`text-base font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {profile.employeeId || 'Not set'}
                    </p>
                  </div>
                  <div>
                    <p className={`text-sm mb-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Department</p>
                    <p className={`text-base font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {profile.department || 'Not set'}
                    </p>
                  </div>
                  <div>
                    <p className={`text-sm mb-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Position</p>
                    <p className={`text-base font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {profile.position || 'Not set'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information Card */}
            <div className={`p-6 rounded-lg shadow-md ${theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
              <h2 className={`text-lg font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Contact Information</h2>
              <p className={`text-sm mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Update your contact details</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <svg className={`w-5 h-5 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Email Address</p>
                  </div>
                  <p className={`text-base ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} bg-${theme === 'dark' ? 'gray-700' : 'gray-50'} px-4 py-2 rounded-md`}>
                    {profile.email || 'Not set'}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <svg className={`w-5 h-5 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Phone Number</p>
                  </div>
                  <p className={`text-base ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} bg-${theme === 'dark' ? 'gray-700' : 'gray-50'} px-4 py-2 rounded-md`}>
                    {profile.phone || 'Not set'}
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          // Edit Mode
          <div className={`p-6 rounded-lg shadow-md ${theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Edit Profile</h2>
              <button 
                type="button"
                onClick={() => setIsEditing(false)}
                className={`text-sm ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
              >
                Cancel
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className={`block mb-2 text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={profile.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
                <div>
                  <label htmlFor="employeeId" className={`block mb-2 text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Employee ID
                  </label>
                  <input
                    type="text"
                    id="employeeId"
                    name="employeeId"
                    value={profile.employeeId}
                    onChange={handleInputChange}
                    placeholder="Enter your employee ID"
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
                <div>
                  <label htmlFor="department" className={`block mb-2 text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Department
                  </label>
                  <input
                    type="text"
                    id="department"
                    name="department"
                    value={profile.department}
                    onChange={handleInputChange}
                    placeholder="Enter your department"
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
                <div>
                  <label htmlFor="position" className={`block mb-2 text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Position
                  </label>
                  <input
                    type="text"
                    id="position"
                    name="position"
                    value={profile.position}
                    onChange={handleInputChange}
                    placeholder="Enter your position"
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={`block mb-2 text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={profile.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={`block mb-2 text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={profile.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                </div>
              </div>
              
              <div className="flex gap-4 mt-6">
                <button 
                  type="submit" 
                  disabled={loading}
                  className={`flex-1 px-6 py-3 font-semibold rounded-md transition ${
                    loading 
                      ? 'bg-blue-400 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-700'
                  } text-white`}
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button 
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className={`px-6 py-3 font-semibold rounded-md transition ${
                    theme === 'dark' 
                      ? 'bg-gray-700 border border-gray-600 text-white hover:bg-gray-600' 
                      : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
