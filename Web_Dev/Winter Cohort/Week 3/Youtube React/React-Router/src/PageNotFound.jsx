import { Link } from "react-router";

export default function PageNotFound() {
    return (
        <div style={{ textAlign: "center" }}>
            <h1>Page Not Found</h1>
            <div>
            <Link to={"/"}>Go to Home Page</Link>
            </div>
            <img style={{ width: "800px" }} src="https://www.digitalmesh.com/images/blog/how-to-find-and-fix-404-not-found-error-1.webp" alt="#" />
        </div>
    )
}