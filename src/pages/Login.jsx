import { useEffect } from "react";
import { Form, Input, Button, Checkbox, Typography, Alert, Divider } from "antd";
import { MailOutlined, LockOutlined, ShopOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { login, clearAuthError } from "../redux/slices/authSlice";
import { selectIsAuthenticated } from "../redux/slices/authSlice";

const { Title, Text } = Typography;

export default function Login() {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { status, error } = useSelector((state) => state.auth);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      const redirectTo = location.state?.from?.pathname || "/";
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => dispatch(clearAuthError()), [dispatch]);

  const onFinish = (values) => {
    dispatch(login({ email: values.email, password: values.password }));
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Branding panel */}
      <div
        style={{
          flex: 1,
          background: "linear-gradient(160deg, #0B1220 0%, #060A12 100%)",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px 56px",
        }}
        className="login-brand-panel"
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 9,
              background: "#14C79A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
            }}
          >
            JF
          </div>
          <span style={{ fontWeight: 700, fontSize: 18 }}>Jain Farms</span>
        </div>

        <div style={{ maxWidth: 420 }}>
          <ShopOutlined style={{ fontSize: 36, color: "#14C79A", marginBottom: 20 }} />
          <Title level={2} style={{ color: "#fff", marginBottom: 12 }}>
            Run your whole store from one dashboard.
          </Title>
          <Text style={{ color: "#98A2B3", fontSize: 15, lineHeight: 1.7 }}>
            Orders, inventory, banking, and customer activity — all in one
            place, updated in real time.
          </Text>
        </div>

        <Text style={{ color: "#667085", fontSize: 13 }}>
          © {new Date().getFullYear()} Jain Farms. All rights reserved.
        </Text>
      </div>

      {/* Form panel */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          background: "#F5F6F8",
        }}
      >
        <div style={{ width: "100%", maxWidth: 380 }}>
          <Title level={3} style={{ marginBottom: 4 }}>Welcome back</Title>
          <Text type="secondary">Sign in to your account to continue.</Text>

          {error && (
            <Alert
              type="error"
              message={error}
              showIcon
              closable
              onClose={() => dispatch(clearAuthError())}
              style={{ marginTop: 20 }}
            />
          )}

          <Form
            form={form}
            layout="vertical"
            style={{ marginTop: 24 }}
            initialValues={{ email: "tusheronno@gmail.com", password: "password123", remember: true }}
            onFinish={onFinish}
            requiredMark={false}
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please enter your email." },
                { type: "email", message: "Enter a valid email address." },
              ]}
            >
              <Input prefix={<MailOutlined style={{ color: "#98A2B3" }} />} placeholder="you@company.com" />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: "Please enter your password." }]}
            >
              <Input.Password prefix={<LockOutlined style={{ color: "#98A2B3" }} />} placeholder="••••••••" />
            </Form.Item>

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>Remember me</Checkbox>
              </Form.Item>
              <a href="#!" style={{ fontSize: 13 }}>Forgot password?</a>
            </div>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={status === "loading"}
                style={{ fontWeight: 600 }}
              >
                Sign in
              </Button>
            </Form.Item>
          </Form>

          <Divider plain style={{ color: "#98A2B3", fontSize: 12 }}>Demo credentials</Divider>
          <Text type="secondary" style={{ fontSize: 12, display: "block", textAlign: "center" }}>
            tusheronno@gmail.com · password123
          </Text>
        </div>
      </div>
    </div>
  );
}
