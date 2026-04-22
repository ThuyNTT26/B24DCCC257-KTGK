import { PageContainer } from '@ant-design/pro-layout';
import { Button, message } from 'antd';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'umi';

import EmployeeTable from '@/components/employee/employeeTable';
import EmployeeForm from '@/components/employee/employeeForm';
import EmployeeFilter from '@/components/employee/employeeFilter';

export default () => {
  const dispatch = useDispatch();
  const { list = [] } = useSelector((state: any) => state.employee || {});

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [filter, setFilter] = useState({
    keyword: '',
    position: '',
    department: '',
  });

  useEffect(() => {
    dispatch({ type: 'employee/load' });
  }, []);

  // 👉 TEST CLICK
  const handleOpen = () => {
    console.log('CLICK BUTTON'); 
    setEditing(null);
    setOpen(true);
  };

  const handleSubmit = (values: any) => {
    const data = {
      ...values,
      id: editing?.id || Date.now().toString(),
    };

    if (editing) {
      dispatch({ type: 'employee/update', payload: data });
      message.success('Cập nhật thành công');
    } else {
      dispatch({ type: 'employee/add', payload: data });
      message.success('Thêm thành công');
    }

    setOpen(false);
    setEditing(null);
  };

  const handleDelete = (record: any) => {
    dispatch({ type: 'employee/remove', payload: record });
  };

  const handleEdit = (record: any) => {
    setEditing(record);
    setOpen(true);
  };

  const filteredData = list
    .filter((item: any) =>
      (item.name || '').toLowerCase().includes(filter.keyword.toLowerCase()) ||
      (item.id || '').toLowerCase().includes(filter.keyword.toLowerCase())
    )
    .filter((item: any) =>
      filter.position ? item.position === filter.position : true
    )
    .filter((item: any) =>
      filter.department ? item.department === filter.department : true
    )
    .sort((a: any, b: any) => Number(b.salary) - Number(a.salary));

  return (
    <PageContainer title="Quản lý nhân viên">
      {/* BUTTON */}
      <Button
        type="primary"
        onClick={handleOpen}
        style={{ marginBottom: 16 }}
      >
        Thêm nhân viên
      </Button>

      {/* FILTER */}
      <EmployeeFilter onChange={setFilter} />

      {/* TABLE */}
      <EmployeeTable
        data={filteredData}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* FORM */}
      <EmployeeForm
        open={open}
        initialValues={editing}
        onCancel={() => {
          setOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSubmit}
      />
    </PageContainer>
  );
};