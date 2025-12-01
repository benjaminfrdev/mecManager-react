import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Button, message, Checkbox } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import Ear from "../../assets/ear.png";
import Medi from "../../assets/medi.png";
import MedicalDeclarationModal from "../../components/user/DoctorForm";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../store/authSlice";

const RegisterPage = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [isDoctor, setIsDoctor] = useState(false);
  const [form] = Form.useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state) => state.auth);

  const handleRegister = async (values) => {
    let username = values.username;
    let password = values.password;
    let userType = values.isDoctor ? "doctor" : "admin"; // Determine user type

    // Update isDoctor state first
    const isDoctorUser = values.isDoctor;
    setIsDoctor(isDoctorUser);

    // Dispatch register action and wait for it to complete
    const resultAction = await dispatch(registerUser({ username, password, userType }));

    // Check if registration was successful
    if (registerUser.fulfilled.match(resultAction)) {
      // If doctor, show modal for additional info
      if (isDoctorUser) {
        setModalVisible(true);
      }
      // If not doctor, navigation will happen via useEffect
    }
  };
  const handleDoctorFormComplete = () => {
    setModalVisible(false);
    navigate("/login");
  };
  // Navigate after successful register
  useEffect(() => {
    if (user) {
      // If doctor, show modal first before redirecting
      if (!isDoctor) {
        navigate("/login");
      }
    }
  }, [user, navigate, isDoctor]);

  return (
    <>
      <div className="flex min-h-screen bg-[#7df2e8]">
        {/* Left Side - Cyan Background with Images and Text */}
        <div className="flex-1 flex flex-col justify-between max-h-screen">
          {/* Top Section - Ear Image */}
          <div className="flex justify-end h-[30%] pr-8 pt-8">
            <img src={Ear} alt="Ear" className="w-1/4 h-auto object-contain" />
          </div>

          {/* Middle Section - Text */}
          <div className="flex-1 flex items-center justify-center px-8">
            <h1 className="text-4xl font-bold text-[#1a5f5a] leading-tight text-center">
              HỆ THỐNG QUẢN LÝ
              <br />
              ĐƠN THUỐC ĐIỆN
              <br />
              TỬ NỘI BỘ
            </h1>
          </div>

          {/* Bottom Section - Medicine Image */}
          <div className="flex justify-center pb-0">
            <img
              src={Medi}
              alt="Medicine"
              className="w-auto h-auto max-h-[45vh] object-contain"
            />
          </div>
        </div>

        {/* Right Side - Register Form */}
        <div className="flex-2 flex justify-center items-center bg-white rounded-tl-[60px] rounded-bl-[60px] shadow-[-4px_0_15px_rgba(0,0,0,0.1)]">
          <div className="w-4/5 max-w-md">
            {/* Title */}
            <h2 className="text-[27px] font-extrabold mb-8 text-black">
              ĐĂNG KÝ TÀI KHOẢN
            </h2>

            {/* User Type Selection */}
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <Form.Item className="mb-0">
                <Checkbox
                  checked={isDoctor}
                  onChange={(e) => {
                    setIsDoctor(e.target.checked);
                    form.setFieldValue("isDoctor", e.target.checked);
                  }}
                  className="text-base font-semibold"
                >
                  <span className="text-black font-semibold">
                    Đăng ký tài khoản cho Bác sĩ
                  </span>
                </Checkbox>
              </Form.Item>
              <p className="text-xs text-gray-600 mt-2 ml-6">
                {isDoctor
                  ? "Sau khi đăng ký, bạn sẽ được điền thông tin chi tiết bác sĩ"
                  : "Để quản lý hệ thống đơn thuốc"}
              </p>
            </div>

            {/* Register Form */}
            <Form
              form={form}
              name="register"
              onFinish={handleRegister}
              autoComplete="off"
              layout="vertical"
              requiredMark={false}
              initialValues={{ isDoctor: false }}
            >
              {/* Username Field */}
              <Form.Item
                label={
                  <span className="font-bold text-black">Tên Đăng Nhập:</span>
                }
                name="username"
                rules={[
                  {
                    required: true,
                    message: "Vui lòng nhập tên đăng nhập!",
                  },
                  {
                    min: 4,
                    message: "Tên đăng nhập phải ít nhất 4 ký tự!",
                  },
                ]}
                className="mb-6"
              >
                <Input
                  prefix={<UserOutlined className="text-gray-400" />}
                  placeholder="Tên đăng nhập"
                  className="rounded-[20px] py-3 px-4 border-black border-[1.5px] hover:border-black focus:border-black"
                  size="large"
                />
              </Form.Item>

              {/* Password Field */}
              <Form.Item
                label={<span className="font-bold text-black">Mật Khẩu:</span>}
                name="password"
                rules={[
                  {
                    required: true,
                    message: "Vui lòng nhập mật khẩu!",
                  },
                  {
                    min: 6,
                    message: "Mật khẩu phải ít nhất 6 ký tự!",
                  },
                ]}
                className="mb-6"
              >
                <Input.Password
                  prefix={<LockOutlined className="text-gray-400" />}
                  placeholder="Nhập mật khẩu"
                  className="rounded-[20px] py-3 px-4 border-black border-[1.5px] hover:border-black focus:border-black"
                  size="large"
                />
              </Form.Item>

              {/* Confirm Password Field */}
              <Form.Item
                label={
                  <span className="font-bold text-black">
                    Nhập lại mật Khẩu:
                  </span>
                }
                name="repassword"
                dependencies={["password"]}
                rules={[
                  {
                    required: true,
                    message: "Vui lòng nhập lại mật khẩu!",
                  },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("password") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error("Mật khẩu nhập lại không khớp!")
                      );
                    },
                  }),
                ]}
                className="mb-6"
              >
                <Input.Password
                  prefix={<LockOutlined className="text-gray-400" />}
                  placeholder="Nhập lại mật khẩu"
                  className="rounded-[20px] py-3 px-4 border-black border-[1.5px] hover:border-black focus:border-black"
                  size="large"
                />
              </Form.Item>

              {/* Hidden field to track doctor status */}
              <Form.Item name="isDoctor" className="hidden" />

              {/* Submit Button */}
              <Form.Item>
                <div className="flex justify-center">
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    className="bg-[#0d6efd] hover:bg-[#084298] border border-black rounded-full px-12 py-2 h-auto text-base font-bold"
                    size="large"
                  >
                    ĐĂNG KÝ
                  </Button>
                </div>
              </Form.Item>
            </Form>

            {/* Login Link */}
            <div className="text-center mt-4">
              <p className="text-sm text-black">
                Đã có tài khoản?{" "}
                <a
                  href="/login"
                  className="text-black hover:underline font-medium"
                >
                  Đăng nhập ngay
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Doctor Information Modal - Only shows if doctor checkbox is selected */}
      {isDoctor && (
        <MedicalDeclarationModal
          visible={modalVisible}
          onClose={handleDoctorFormComplete}
        />
      )}
    </>
  );
};

export default RegisterPage;
