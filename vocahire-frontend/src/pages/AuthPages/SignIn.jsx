import PageMeta from "../../components/common/PageMeta.jsx";
import AuthLayout from "./AuthPageLayout.jsx";
import SignInForm from "../../components/auth/SignInForm.jsx";

export default function SignIn() {
  return (
    <>
      <PageMeta
        title="SignIn | Vocahire SignIn Page"
        description="This is the SignIn page for Vocahire, a platform that connects language learners with native speakers for personalized language practice and cultural exchange."
      />
      <AuthLayout>
        <SignInForm />
      </AuthLayout>
    </>
  );
}
