// =======================
// STATUS (giá trị hệ thống)
// =======================
export const STATUS = {
  PROBATION: 'probation',   // thử việc
  OFFICIAL: 'official',     // chính thức
  LEAVE: 'leave',           // nghỉ phép
  RESIGNED: 'resigned',     // đã thôi việc
};

// =======================
// STATUS LABEL (hiển thị)
// =======================
export const STATUS_LABEL: Record<string, string> = {
  probation: 'Thử việc',
  official: 'Chính thức',
  leave: 'Nghỉ phép',
  resigned: 'Đã thôi việc',
};

// =======================
// STATUS COLOR (hiển thị tag màu)
// =======================
export const STATUS_COLOR: Record<string, string> = {
  probation: 'orange',
  official: 'green',
  leave: 'blue',
  resigned: 'red',
};

// =======================
// POSITION (dropdown chức vụ)
// =======================
export const POSITION_OPTIONS = [
  { label: 'Developer', value: 'dev' },
  { label: 'Tester', value: 'tester' },
  { label: 'Manager', value: 'manager' },
];

// =======================
// DEPARTMENT (dropdown phòng ban)
// =======================
export const DEPARTMENT_OPTIONS = [
  { label: 'IT', value: 'IT' },
  { label: 'HR', value: 'HR' },
  { label: 'Kế toán', value: 'accounting' },
];

// =======================
// STATUS OPTIONS (dropdown trạng thái)
// =======================
export const STATUS_OPTIONS = [
  { label: 'Thử việc', value: STATUS.PROBATION },
  { label: 'Chính thức', value: STATUS.OFFICIAL },
  { label: 'Nghỉ phép', value: STATUS.LEAVE },
  { label: 'Đã thôi việc', value: STATUS.RESIGNED },
];