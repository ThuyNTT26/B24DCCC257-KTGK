const KEY = 'EMPLOYEE_LIST';

// lấy danh sách
export const getEmployees = () => {
  try {
    const data = localStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Lỗi đọc localStorage:', error);
    return [];
  }
};

// lưu danh sách
export const saveEmployees = (data: any[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Lỗi ghi localStorage:', error);
  }
};