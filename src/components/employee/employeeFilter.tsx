import { Input, Select, Row, Col } from 'antd';
import { useState, useEffect } from 'react';

import {
  POSITION_OPTIONS,
  DEPARTMENT_OPTIONS,
} from '@/constants/employee';

interface FilterType {
  keyword: string;
  position: string;
  department: string;
}

interface Props {
  onChange: (filter: FilterType) => void;
}

export default (props: Props) => {
  const { onChange } = props;

  const [filter, setFilter] = useState<FilterType>({
    keyword: '',
    position: '',
    department: '',
  });

  // mỗi khi filter thay đổi → gửi lên cha
  useEffect(() => {
    onChange(filter);
  }, [filter, onChange]);

  return (
    <Row gutter={16} style={{ marginBottom: 16 }}>
      {/* Tìm kiếm */}
      <Col span={8}>
        <Input
          placeholder="Tìm theo tên hoặc mã"
          allowClear
          onChange={(e) =>
            setFilter({
              ...filter,
              keyword: e.target.value,
            })
          }
        />
      </Col>

      {/* Lọc chức vụ */}
      <Col span={8}>
        <Select
          placeholder="Chọn chức vụ"
          allowClear
          style={{ width: '100%' }}
          options={POSITION_OPTIONS}
          onChange={(value) =>
            setFilter({
              ...filter,
              position: value || '',
            })
          }
        />
      </Col>

      {/* Lọc phòng ban */}
      <Col span={8}>
        <Select
          placeholder="Chọn phòng ban"
          allowClear
          style={{ width: '100%' }}
          options={DEPARTMENT_OPTIONS}
          onChange={(value) =>
            setFilter({
              ...filter,
              department: value || '',
            })
          }
        />
      </Col>
    </Row>
  );
};