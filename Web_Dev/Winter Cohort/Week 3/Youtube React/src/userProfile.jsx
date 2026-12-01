import style from './css/userProfile.module.css'
function UserProfile() {
    return (
        <div>
            <div className={style.card}>
                <img className={style.img} src="https://images.pexels.com/photos/39686789/pexels-photo-39686789/free-photo-of-scenic-lake-eibsee-with-alpine-mountains-view.jpeg?cs=tinysrgb&dpr=1&w=500" />
                <div className={style.textWrap}>
                    <h4>Sujeet Oraon</h4>
                    <p>Software Developer</p>
                </div>
            </div>
        </div>
    )
}

export default UserProfile;