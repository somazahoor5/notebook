
function UserCard({ user}) {
    return (
        <div style={{border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius:'8px' }}>
            <img src={user.picture.large} alt="User" style={{borderRadius:'50%'}} />
            <h3>{user.name.first} {user.name.last}</h3>
            <p>{user.email}</p>
            <p>{user.location.country}</p>
            </div>
    );

}
export default UserCard;