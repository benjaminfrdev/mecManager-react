import React, { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Form, Input, Button, Checkbox, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../store/authSlice";
import medibgImg from "../../assets/medibg.png";
import doctorloginImg from "../../assets/doclogin.png";

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, user, token } = useSelector((state) => state.auth);

  const handleLogin = async (values) => {
    try {
      const resultAction = await dispatch(loginUser(values));
      if (loginUser.fulfilled.match(resultAction)) {
        message.success("Đăng nhập thành công!");
        navigate("/dashboard", { replace: true });
      } else {
        if (resultAction.payload) {
          message.error(
            resultAction.payload.message ||
            "Đăng nhập thất bại! Vui lòng kiểm tra lại."
          );
        } else {
          message.error("Đăng nhập thất bại! Vui lòng thử lại sau.");
        }
      }
    } catch (err) {
      message.error("Đã xảy ra lỗi!");
    }
  };

  return (
    <div className="w-full h-full flex min-h-screen bg-[#7df2e8]">
      {/* Left Side - Doctor Illustration */}
      <div className="flex-1 flex justify-center items-center relative overflow-hidden">
        <div className="relative text-center w-full h-full">
          {/* Background Image */}
          <img
            src={medibgImg}
            alt="Medical Background"
            className="absolute top-0 left-0 w-full h-full"
          />
          {/* Doctor Image */}
          <img
            src={doctorloginImg}
            alt="Doctor"
            className="relative z-10 w-auto h-2/3  mx-auto mt-48 object-contain"
          />
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex justify-center items-center bg-white rounded-tl-[60px] rounded-bl-[60px] shadow-[-4px_0_15px_rgba(0,0,0,0.1)]">
        <div className="w-4/5 max-w-md">
          {/* Title */}
          <h2 className="text-3xl font-extrabold mb-8 text-black">ĐĂNG NHẬP</h2>

          {/* Login Form */}
          <Form
            name="login"
            onFinish={handleLogin}
            autoComplete="off"
            layout="vertical"
            requiredMark={false}
          >
            {/* Username */}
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
              ]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="Tên đăng nhập"
                className="rounded-full py-2 px-4 border-black border-[1.5px]"
                size="large"
              />
            </Form.Item>

            {/* Password */}
            <Form.Item
              label={<span className="font-bold text-black">Mật Khẩu:</span>}
              name="password"
              rules={[
                {
                  required: true,
                  message: "Vui lòng nhập mật khẩu!",
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="Nhập mật khẩu"
                className="rounded-full py-2 px-4 border-black border-[1.5px]"
                size="large"
              />
            </Form.Item>

            {/* Remember Me & Forgot Password */}
            <div className="flex justify-between items-center mb-6">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox className="text-black">Nhớ tài khoản</Checkbox>
              </Form.Item>
              <NavLink
                to="/forgot-password"
                className="text-black text-sm hover:underline"
              >
                Quên Mật Khẩu?
              </NavLink>
            </div>

            {/* Submit Button */}
            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="w-full bg-[#7df2e8] hover:bg-[#5dd4d0] text-black border-none rounded-full py-2 h-12 text-base font-bold"
                size="large"
              >
                ĐĂNG NHẬP
              </Button>
            </Form.Item>

            {/* Sign Up Link */}
            <div className="text-center mt-4">
              <span className="text-gray-600 text-sm">Chưa có tài khoản? </span>
              <NavLink
                to="/signup"
                className="text-[#7df2e8] text-sm font-semibold hover:underline hover:text-[#5dd4d0]"
              >
                Đăng ký ngay
              </NavLink>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
