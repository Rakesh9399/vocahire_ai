import PageMeta from "../../components/common/PageMeta.jsx";
import AuthLayout from "./AuthPageLayout.jsx";
import ForgotPasswordForm from "../../components/auth/ForgotPasswordForm.jsx";

export default function ForgotPassword() {
  return (
    <>
      <PageMeta
        title="Forgot Password | Vocahire Forgot Password Page"
        description="This is the Forgot Password page for Vocahire, a platform that connects language learners with native speakers for personalized language practice and cultural exchange."
      />
      <AuthLayout>
        <ForgotPasswordForm />
      </AuthLayout>
    </>
  );
}
