import { Table, Button, Popconfirm, Tag, Space, message } from 'antd';

import {
  STATUS_LABEL,
  STATUS_COLOR,
  STATUS,
} from '@/constants/employee';

import { formatSalary } from '@/utils/employee';

interface Props {
  data: any[];
  onEdit: (record: any) => void;
  onDelete: (record: any) => void;
}

export default (props: Props) => {
  const { data, onEdit, onDelete } = props;

  const columns = [
    {
      title: 'Mã',
      dataIndex: 'id',
    },
    {
      title: 'Họ tên',
      dataIndex: 'name',
    },
    {
      title: 'Chức vụ',
      dataIndex: 'position',
    },
    {
      title: 'Phòng ban',
      dataIndex: 'department',
    },
    {
      title: 'Lương',
      dataIndex: 'salary',
      render: (salary: number) => formatSalary(salary),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      render: (status: string) => (
        <Tag color={STATUS_COLOR[status]}>
          {STATUS_LABEL[status]}
        </Tag>
      ),
    },
    {
      title: 'Hành động',
      render: (_: any, record: any) => {
        const canDelete =
          record.status === STATUS.PROBATION ||
          record.status === STATUS.RESIGNED;

        return (
          <Space>
            {/* Sửa */}
            <Button type="link" onClick={() => onEdit(record)}>
              Sửa
            </Button>

            {/* Xóa */}
            <Popconfirm
              title="Bạn có chắc muốn xóa?"
              onConfirm={() => {
                if (!canDelete) {
                  message.error('Chỉ được xóa nhân viên thử việc hoặc đã thôi việc');
                  return;
                }
                onDelete(record);
                message.success('Xóa thành công');
              }}
            >
              <Button type="link" danger>
                Xóa
              </Button>
            </Popconfirm>
          </Space>
        );
      },
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 5 }}
    />
  );
};