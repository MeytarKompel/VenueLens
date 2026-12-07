import { Header } from "../../components/Header/Header";
import { BackButton } from "../../components/BackButton/BackButton";
import "../PageNotFound/PageNotFound.css";

export function PageNotFound({ backButton }) {
  return (
    <>
      <Header />
      <div className="pageNotFoundSection">
        <div className="pageNotFoundMessage">
          <img
            src="/images/404_no_bg.png"
            alt="Error"
            className="pageNotFoundImage"
          />
          404!!!! Page Not Found
          <BackButton
            variant="contained"
            onClick={backButton}
            className="backFromPNF"
          >
            Back
          </BackButton>
        </div>
      </div>
    </>
  );
}
