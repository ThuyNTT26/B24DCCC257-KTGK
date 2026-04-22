// =======================
// Sinh mã nhân viên
// =======================
export const generateEmployeeId = () => {
  return 'EMP' + Date.now(); 
  // ví dụ: EMP17123456789
};


// =======================
// Validate tên (không ký tự đặc biệt)
// =======================
export const validateName = (name: string) => {
  const regex = /^[a-zA-ZÀ-ỹ\s]+$/;

  return regex.test(name);
};


// =======================
// Format tiền lương
// =======================
export const formatSalary = (salary: number) => {
  if (!salary && salary !== 0) return '';

  return salary.toLocaleString('vi-VN') + ' đ';
};


// =======================
// Tìm kiếm (theo tên hoặc mã)
// =======================
export const matchKeyword = (
  employee: any,
  keyword: string
) => {
  if (!keyword) return true;

  const lower = keyword.toLowerCase();

  return (
    employee.name.toLowerCase().includes(lower) ||
    employee.id.toLowerCase().includes(lower)
  );
};


// =======================
// Lọc theo điều kiện
// =======================
export const filterEmployee = (
  list: any[],
  filter: {
    keyword?: string;
    position?: string;
    department?: string;
  }
) => {
  return list
    .filter(item => matchKeyword(item, filter.keyword || ''))
    .filter(item =>
      filter.position ? item.position === filter.position : true
    )
    .filter(item =>
      filter.department ? item.department === filter.department : true
    );
};


// =======================
// Sắp xếp lương giảm dần
// =======================
export const sortBySalaryDesc = (list: any[]) => {
  return [...list].sort((a, b) => b.salary - a.salary);
};