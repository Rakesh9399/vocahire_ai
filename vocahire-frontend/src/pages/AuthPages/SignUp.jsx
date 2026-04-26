import PageMeta from "../../components/common/PageMeta.jsx";
import AuthLayout from "./AuthPageLayout.jsx";
import SignUpForm from "../../components/auth/SignUpForm.jsx";

export default function SignUp() {
  return (
    <>
      <PageMeta
        title="SignUp | Vocahire SignUp Page"
        description="This is the SignUp page for Vocahire, a platform that connects language learners with native speakers for personalized language practice and cultural exchange."
      />
      <AuthLayout>
        <SignUpForm />
      </AuthLayout>
    </>
  );
}
