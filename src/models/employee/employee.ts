export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  salary: number;
  status: string;
}

export interface EmployeeState {
  list: Employee[];
}

const STORAGE_KEY = 'EMPLOYEE_DATA';

const EmployeeModel = {
  namespace: 'employee',

  state: {
    list: [],
  } as EmployeeState,

  reducers: {
    // set lại toàn bộ list
    setList(state: EmployeeState, { payload }: any) {
      return {
        ...state,
        list: payload,
      };
    },

    // thêm nhân viên
    add(state: EmployeeState, { payload }: any) {
      const newList = [...state.list, payload];

      // lưu localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));

      return {
        ...state,
        list: newList,
      };
    },

    // cập nhật
    update(state: EmployeeState, { payload }: any) {
      const newList = state.list.map((item) =>
        item.id === payload.id ? payload : item
      );

      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));

      return {
        ...state,
        list: newList,
      };
    },

    // xóa
    remove(state: EmployeeState, { payload }: any) {
      const newList = state.list.filter((item) => item.id !== payload.id);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));

      return {
        ...state,
        list: newList,
      };
    },
  },

  effects: {
    // load dữ liệu từ localStorage
    *load(_: any, { put }: any) {
      const data = localStorage.getItem(STORAGE_KEY);

      if (data) {
        yield put({
          type: 'setList',
          payload: JSON.parse(data),
        });
      } else {
        yield put({
          type: 'setList',
          payload: [],
        });
      }
    },
  },
};

export default EmployeeModel;