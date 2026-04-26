import PageMeta from "../../components/common/PageMeta.jsx";
import AuthLayout from "./AuthPageLayout.jsx";
import ResetPasswordForm from "../../components/auth/ResetPasswordForm.jsx";

export default function ResetPassword() {
  return (
    <>
      <PageMeta
        title="Reset Password | Vocahire Reset Password Page"
        description="This is the Reset Password page for Vocahire, a platform that connects language learners with native speakers for personalized language practice and cultural exchange."
      />
      <AuthLayout>
        <ResetPasswordForm />
      </AuthLayout>
    </>
  );
}
