import { useSelector } from 'react-redux';

const ListUser = () => {
  const users = useSelector((state: any) => state.users);

  return (
    <div style={{ padding: 24 }}>
      <table style={{ borderCollapse: 'collapse', width: '100%', maxWidth: 800, margin: '0 auto' }} border={1}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(users) && users.map((user: any) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.userName}</td>
              <td>{user.gender}</td>
              <td>{user.dateBirth}</td>
              <td>{user.address}</td>
              <td>
                <button>Sửa</button>
                <button style={{ marginLeft: 8 }}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListUser;