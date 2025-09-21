import { useSelector } from 'react-redux';

const Profile = () => {
  const profile = useSelector((state: any) => state.profile);

  if (!profile) return <div>Không có dữ liệu user</div>;

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 24 }}>
      <h2>Thông tin cá nhân</h2>
      <div>Id: {profile.id}</div>
      <div>Họ và tên: {profile.userName}</div>
      <div>Giới tính: {profile.gender}</div>
      <div>Ngày sinh: {profile.dateBirth}</div>
      <div>Địa chỉ: {profile.address}</div>
    </div>
  );
};

export default Profile;