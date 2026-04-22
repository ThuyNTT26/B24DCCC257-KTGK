import { Modal, Form, Input, Select, InputNumber } from 'antd';
import { useEffect } from 'react';

import {
  POSITION_OPTIONS,
  DEPARTMENT_OPTIONS,
  STATUS_OPTIONS,
} from '@/constants/employee';

import { validateName } from '@/utils/employee';

interface Props {
  open: boolean;
  onCancel: () => void;
  onSubmit: (values: any) => void;
  initialValues?: any;
}

const EmployeeForm = (props: Props) => {
  const { open, onCancel, onSubmit, initialValues } = props;

  const [form] = Form.useForm();

  // set dữ liệu khi edit
  useEffect(() => {
    if (open) {
      if (initialValues) {
        form.setFieldsValue(initialValues);
      } else {
        form.resetFields();
      }
    }
  }, [open, initialValues]);

  return (
    <Modal
      title={initialValues ? 'Cập nhật nhân viên' : 'Thêm nhân viên'}
      visible={open}
      onCancel={onCancel}
      destroyOnClose={true}   
      onOk={() => {
        form
          .validateFields()
          .then((values) => {
            onSubmit(values);
          })
          .catch(() => {});
      }}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          status: 'probation',
        }}
      >
        {/* Tên */}
        <Form.Item
          name="name"
          label="Họ tên"
          rules={[
            { required: true, message: 'Không được để trống' },
            {
              validator: (_, value) => {
                if (!value || validateName(value)) return Promise.resolve();
                return Promise.reject(
                  new Error('Tên không được chứa ký tự đặc biệt')
                );
              },
            },
          ]}
        >
          <Input placeholder="Nhập họ tên" maxLength={50} />
        </Form.Item>

        {/* Chức vụ */}
        <Form.Item
          name="position"
          label="Chức vụ"
          rules={[{ required: true, message: 'Vui lòng chọn chức vụ' }]}
        >
          <Select
            placeholder="Chọn chức vụ"
            options={POSITION_OPTIONS}
          />
        </Form.Item>

        {/* Phòng ban */}
        <Form.Item
          name="department"
          label="Phòng ban"
          rules={[{ required: true, message: 'Vui lòng chọn phòng ban' }]}
        >
          <Select
            placeholder="Chọn phòng ban"
            options={DEPARTMENT_OPTIONS}
          />
        </Form.Item>

        {/* Lương */}
        <Form.Item
          name="salary"
          label="Lương"
          rules={[{ required: true, message: 'Không được để trống' }]}
        >
          <InputNumber
            style={{ width: '100%' }}
            min={0}
            placeholder="Nhập lương"
          />
        </Form.Item>

        {/* Trạng thái */}
        <Form.Item
          name="status"
          label="Trạng thái"
          rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
        >
          <Select
            placeholder="Chọn trạng thái"
            options={STATUS_OPTIONS}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EmployeeForm;