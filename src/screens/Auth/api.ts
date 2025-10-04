import apiClient from '../../network/apiClient';

// ✅ Use consistent async/await pattern with proper error handling
export const getOTP = async (mobileNumber: string) => {
  try {
    const response = await apiClient.get(`c27d436c-3d0e-42f9-822b-a0653c28f948`);
    
    // Optional: standard response destructuring
    const { success, data, message } = response.data;

    if (success) {
      console.log('✅ OTP sent successfully:', data);
      return { success: true, data, message };
    } else {
      console.warn('⚠️ OTP request failed:', message);
      return { success: false, message };
    }
  } catch (error: any) {
    console.error('❌ getOTP error:', error?.message || error);
    return { success: false, message: error?.message || 'Something went wrong' };
  }
};
