import Button from "@mui/material/Button";
import "../PageNotFound/PageNotFound.css";

export function PageNotFound({ backButton }) {
  return (
    <div className="pageNotFoundSection">
      <Button variant="contained" onClick={backButton} className="backFromPNF">Back</Button>
      <div className="pageNotFoundMessage">404!!!! Page Not Found</div>
    </div>
  );
}
