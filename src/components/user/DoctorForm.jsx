import React, { useState, useEffect } from "react";
import {
  Modal,
  Form,
  Input,
  DatePicker,
  Select,
  Button,
  Steps,
  message,
  Upload,
} from "antd";
import {
  LeftOutlined,
  UploadOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  submitDoctorRegistration,
  updateDoctor,
  clearError,
  clearSuccess,
} from "../../store/doctorSlice";
import { notifySuccess, notifyError } from "../../utils/notification";
import dayjs from "dayjs";

const { TextArea } = Input;
const { Step } = Steps;

const MedicalDeclarationModal = ({ visible, onClose, doctor = null, mode = "create" }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [form] = Form.useForm();

  const dispatch = useDispatch();
  const { loading, error, successMessage } = useSelector(
    (state) => state.doctor
  );

  // Step 1 form
  const [step1Data, setStep1Data] = useState({});

  // Step 2 form
  const [step2Data, setStep2Data] = useState({});

  // File uploads
  const [uploadedFiles, setUploadedFiles] = useState({
    practiceDocument: null,
    licenseDocument: null,
  });

  // Load draft from localStorage on mount OR load doctor data for editing
  useEffect(() => {
    if (mode === "update" && doctor && visible) {
      // Pre-populate form with existing doctor data
      const convertDatesToDayjs = (dateStr) => {
        if (!dateStr) return null;
        return dayjs(dateStr);
      };

      const step1 = {
        fullName: doctor.fullName || "",
        birthDate: convertDatesToDayjs(doctor.dob),
        phoneNumber: doctor.phone || "",
        citizenId: doctor.cccd || "",
        issueDate: convertDatesToDayjs(doctor.cccdIssueDate),
        issuePlace: doctor.cccdIssuePlace || "",
        currentAddress: doctor.currentAddress || "",
        email: doctor.email || "",
      };

      const step2 = {
        medicalRecordNumber: doctor.practiceCertificateNo || "",
        recordIssueDate: convertDatesToDayjs(doctor.practiceCertificateIssueDate),
        recordIssuePlace: doctor.practiceCertificateIssuePlace || "",
        practiceNumber: doctor.licenseNo || "",
        practiceIssueDate: convertDatesToDayjs(doctor.licenseIssueDate),
        practiceIssuePlace: doctor.licenseIssuePlace || "",
        qualification: "", // Not in doctor object, keep empty
      };

      setStep1Data(step1);
      setStep2Data(step2);

      // Set form fields
      form.setFieldsValue({
        ...step1,
        ...step2,
        workplace: doctor.workplace || "",
      });
    } else if (mode === "create") {
      // Load draft from localStorage only in create mode
      const draft = localStorage.getItem("doctorDraft");
      if (draft) {
        try {
          const parsedDraft = JSON.parse(draft);

          // Convert date strings back to dayjs objects
          const convertDates = (data) => {
            const converted = { ...data };
            const dateFields = [
              'birthDate',
              'issueDate',
              'recordIssueDate',
              'practiceIssueDate'
            ];

            dateFields.forEach(field => {
              if (converted[field] && typeof converted[field] === 'string') {
                converted[field] = dayjs(converted[field]);
              }
            });

            return converted;
          };

          setStep1Data(convertDates(parsedDraft.step1Data || {}));
          setStep2Data(convertDates(parsedDraft.step2Data || {}));
          // Note: Files are not stored in localStorage, user needs to re-upload
          message.info("Dữ liệu nháp đã được tải");
        } catch (e) {
          console.error("Failed to load draft:", e);
        }
      }
    }
  }, [visible, mode, doctor, form]);

  // Clear Redux messages
  useEffect(() => {
    if (error) {
      notifyError('Gửi hồ sơ thất bại', error);
      dispatch(clearError());
    }
    if (successMessage) {
      notifySuccess(
        'Gửi hồ sơ thành công!',
        'Profile Doctor đã được gửi phê duyệt vui lòng đợi duyệt để truy cập hệ thống'
      );
      dispatch(clearSuccess());
      // Clear localStorage draft after successful submission
      localStorage.removeItem('doctorDraft');
      handleClose();
    }
  }, [error, successMessage, dispatch]);

  const handleStep1Next = async () => {
    try {
      const values = await form.validateFields([
        "fullName",
        "birthDate",
        "phoneNumber",
        "citizenId",
        "issueDate",
        "issuePlace",
        "currentAddress",
        "email",
      ]);
      setStep1Data(values);
      setCurrentStep(1);
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  const handleStep2Next = async () => {
    try {
      const values = await form.validateFields([
        "medicalRecordNumber",
        "recordIssueDate",
        "recordIssuePlace",
        "practiceNumber",
        "practiceIssueDate",
        "practiceIssuePlace",
        "qualification",
      ]);
      setStep2Data(values);
      setCurrentStep(2);
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  // Handle file upload
  const handleFileUpload = (fieldName, file) => {
    if (file) {
      setUploadedFiles((prev) => ({
        ...prev,
        [fieldName]: file,
      }));
      message.success(`${file.name} tải lên thành công!`);
    }
  };

  // Remove uploaded file
  const handleRemoveFile = (fieldName) => {
    setUploadedFiles((prev) => ({
      ...prev,
      [fieldName]: null,
    }));
    message.success("Tệp đã được xóa!");
  };

  // Custom upload handler (prevents automatic upload)
  const beforeUpload = (file) => {
    return false;
  };

  // Save draft to localStorage (LƯU BẢN NHẬP)
  const handleStep3SaveDraft = async () => {
    try {
      const values = await form.validateFields(["workplace"]);

      if (!uploadedFiles.practiceDocument || !uploadedFiles.licenseDocument) {
        message.error("Vui lòng tải lên tất cả các tài liệu cần thiết!");
        return;
      }

      // Create draft object
      const draftData = {
        step1Data,
        step2Data,
        workplace: values.workplace,
        practiceDocumentFile: uploadedFiles.practiceDocument,
        licenseDocumentFile: uploadedFiles.licenseDocument,
        savedAt: new Date().toISOString(),
      };

      // Save to localStorage
      localStorage.setItem("doctorDraft", JSON.stringify(draftData));
      message.success("Đã lưu bản nhập thành công!");
    } catch (error) {
      console.error("Validation failed:", error);
      message.error("Lưu bản nhập thất bại");
    }
  };

  // Submit doctor registration or update (GỬI HỒ SƠ)
  const handleStep3Submit = async () => {
    try {
      const values = await form.validateFields(["workplace"]);

      // For update mode, files are optional (only if user wants to change them)
      if (mode === "create" && (!uploadedFiles.practiceDocument || !uploadedFiles.licenseDocument)) {
        message.error("Vui lòng tải lên tất cả các tài liệu cần thiết!");
        return;
      }

      // Combine all data
      const submitData = {
        ...step1Data,
        ...step2Data,
        workplace: values.workplace,
        practiceDocumentFile: uploadedFiles.practiceDocument,
        licenseDocumentFile: uploadedFiles.licenseDocument,
      };

      // If updating, add the doctor ID
      if (mode === "update" && doctor) {
        submitData.id = doctor.id;
        submitData.userId = doctor.userId;
      }

      // Submit to API via Redux
      if (mode === "update") {
        dispatch(updateDoctor(submitData));
      } else {
        dispatch(submitDoctorRegistration(submitData));
      }
    } catch (error) {
      console.error("Validation failed:", error);
      message.error(mode === "update" ? "Cập nhật thất bại" : "Gửi hồ sơ thất bại");
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleClose = () => {
    form.resetFields();
    setCurrentStep(0);
    setStep1Data({});
    setStep2Data({});
    setUploadedFiles({ practiceDocument: null, licenseDocument: null });
    onClose();
  };

  // File upload component
  const renderFileUpload = (fieldName, label) => (
    <Form.Item
      label={
        <span className="font-semibold">
          {label} <span className="text-red-500">*</span>
        </span>
      }
      name={fieldName}
    >
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
        {uploadedFiles[fieldName] ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                <span className="text-sm font-bold text-blue-600">
                  {uploadedFiles[fieldName].name
                    .split(".")
                    .pop()
                    ?.toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-semibold text-gray-800">
                  {uploadedFiles[fieldName].name}
                </p>
                <p className="text-xs text-gray-500">
                  {(uploadedFiles[fieldName].size / 1024).toFixed(2)} KB
                </p>
              </div>
            </div>
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleRemoveFile(fieldName)}
            />
          </div>
        ) : (
          <Upload
            beforeUpload={beforeUpload}
            onChange={(info) => {
              if (info.file) {
                handleFileUpload(fieldName, info.file);
              }
            }}
            maxCount={1}
            accept="image/*,.pdf"
            className="w-full"
          >
            <Button
              icon={<UploadOutlined />}
              type="link"
              className="text-blue-600"
            >
              Nhấp để tải lên
            </Button>
          </Upload>
        )}
      </div>
    </Form.Item>
  );

  // Step 3 Form
  const renderStep3 = () => (
    <Form form={form} layout="vertical" className="space-y-4">
      {renderFileUpload("practiceDocument", "TÀI LIỆU CHỨNG CHI HÀNH NGHỀ")}

      {renderFileUpload("licenseDocument", "TÀI LIỆU GIẤY PHÉP HÀNH NGHỀ")}

      <Form.Item
        label={
          <span className="font-semibold">
            CƠ SỞ LÀM VIỆC <span className="text-red-500">*</span>
          </span>
        }
        name="workplace"
        rules={[{ required: true, message: "Vui lòng nhập cơ sở làm việc!" }]}
      >
        <Input placeholder="Nhập cơ sở làm việc" />
      </Form.Item>

      <div className="flex justify-center gap-4 mt-6">
        <Button
          type="primary"
          loading={loading}
          className="bg-gray-600 hover:bg-gray-700 border-none rounded-full px-8 py-2 h-auto font-semibold"
          onClick={handleStep3SaveDraft}
        >
          LƯU BẢN NHẬP
        </Button>
        <Button
          type="primary"
          loading={loading}
          className="bg-[#4dd4c7] hover:bg-[#3bc4b7] border-none rounded-full px-8 py-2 h-auto font-semibold"
          onClick={handleStep3Submit}
        >
          GỬI HỒ SƠ
        </Button>
      </div>
    </Form>
  );

  // Step 1 Form
  const renderStep1 = () => (
    <Form
      form={form}
      layout="vertical"
      className="space-y-4"
      initialValues={step1Data}
    >
      <div className="grid grid-cols-3 gap-4">
        <Form.Item
          label={
            <span className="font-semibold">
              HỌ VÀ TÊN <span className="text-red-500">*</span>
            </span>
          }
          name="fullName"
          rules={[{ required: true, message: "Vui lòng nhập họ và tên!" }]}
        >
          <Input placeholder="Nhập họ và tên" />
        </Form.Item>

        <Form.Item
          label={
            <span className="font-semibold">
              NGÀY SINH <span className="text-red-500">*</span>
            </span>
          }
          name="birthDate"
          rules={[{ required: true, message: "Vui lòng chọn ngày sinh!" }]}
        >
          <DatePicker
            placeholder="Chọn ngày"
            format="DD/MM/YYYY"
            className="w-full"
          />
        </Form.Item>

        <Form.Item
          label={
            <span className="font-semibold">
              SỐ ĐIỆN THOẠI <span className="text-red-500">*</span>
            </span>
          }
          name="phoneNumber"
          rules={[
            { required: true, message: "Vui lòng nhập số điện thoại!" },
            { pattern: /^[0-9]{10}$/, message: "Số điện thoại không hợp lệ!" },
          ]}
        >
          <Input placeholder="Nhập số điện thoại" />
        </Form.Item>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Form.Item
          label={
            <span className="font-semibold">
              SỐ CCCD <span className="text-red-500">*</span>
            </span>
          }
          name="citizenId"
          rules={[{ required: true, message: "Vui lòng nhập số CCCD!" }]}
        >
          <Input placeholder="Nhập số CCCD" />
        </Form.Item>

        <Form.Item
          label={
            <span className="font-semibold">
              NGÀY CẤP <span className="text-red-500">*</span>
            </span>
          }
          name="issueDate"
          rules={[{ required: true, message: "Vui lòng chọn ngày cấp!" }]}
        >
          <DatePicker
            placeholder="Chọn ngày"
            format="DD/MM/YYYY"
            className="w-full"
          />
        </Form.Item>

        <Form.Item
          label={
            <span className="font-semibold">
              NƠI CẤP <span className="text-red-500">*</span>
            </span>
          }
          name="issuePlace"
          rules={[{ required: true, message: "Vui lòng nhập nơi cấp!" }]}
        >
          <Input placeholder="Nhập nơi cấp" />
        </Form.Item>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Form.Item
          label={<span className="font-semibold">NƠI Ở HIỆN NAY</span>}
          name="currentAddress"
        >
          <Input placeholder="Địa chỉ cụ thể" />
        </Form.Item>
        <Form.Item
          label={
            <span className="font-semibold">
              EMAIL <span className="text-red-500">*</span>
            </span>
          }
          name="email"
          rules={[
            { required: true, message: "Vui lòng nhập email!" },
            { type: "email", message: "Email không hợp lệ!" },
          ]}
          className=""
        >
          <Input placeholder="Nhập email" />
        </Form.Item>
      </div>
    </Form>
  );

  const renderStep2 = () => (
    <Form
      form={form}
      layout="vertical"
      className="space-y-4"
      initialValues={step2Data}
    >
      <div className="grid grid-cols-3 gap-4">
        <Form.Item
          label={
            <span className="font-semibold">
              SỐ CCHN <span className="text-red-500">*</span>
            </span>
          }
          name="medicalRecordNumber"
          rules={[{ required: true, message: "Vui lòng nhập số CCHN!" }]}
        >
          <Input placeholder="Nhập số" />
        </Form.Item>

        <Form.Item
          label={
            <span className="font-semibold">
              NGÀY CẤP <span className="text-red-500">*</span>
            </span>
          }
          name="recordIssueDate"
          rules={[{ required: true, message: "Vui lòng chọn ngày cấp!" }]}
        >
          <DatePicker
            placeholder="Chọn ngày"
            format="DD/MM/YYYY"
            className="w-full"
          />
        </Form.Item>

        <Form.Item
          label={
            <span className="font-semibold">
              NƠI CẤP <span className="text-red-500">*</span>
            </span>
          }
          name="recordIssuePlace"
          rules={[{ required: true, message: "Vui lòng nhập nơi cấp!" }]}
        >
          <Input placeholder="Nhập nơi cấp" />
        </Form.Item>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Form.Item
          label={
            <span className="font-semibold">
              SỐ GPHN <span className="text-red-500">*</span>
            </span>
          }
          name="practiceNumber"
          rules={[{ required: true, message: "Vui lòng nhập số GPHN!" }]}
        >
          <Input placeholder="Nhập số" />
        </Form.Item>

        <Form.Item
          label={
            <span className="font-semibold">
              NGÀY CẤP <span className="text-red-500">*</span>
            </span>
          }
          name="practiceIssueDate"
          rules={[{ required: true, message: "Vui lòng chọn ngày cấp!" }]}
        >
          <DatePicker
            placeholder="Chọn ngày"
            format="DD/MM/YYYY"
            className="w-full"
          />
        </Form.Item>

        <Form.Item
          label={
            <span className="font-semibold">
              NƠI CẤP <span className="text-red-500">*</span>
            </span>
          }
          name="practiceIssuePlace"
          rules={[{ required: true, message: "Vui lòng nhập nơi cấp!" }]}
        >
          <Input placeholder="Nhập nơi cấp" />
        </Form.Item>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Form.Item
          label={
            <span className="font-semibold">
              VĂN BẰNG CHUYÊN MÔN <span className="text-red-500">*</span>
            </span>
          }
          name="qualification"
          rules={[{ required: true, message: "Vui lòng chọn văn bằng!" }]}
        >
          <Select placeholder="Chọn văn bằng chuyên môn">
            <Select.Option value="bacsi">Bác sĩ</Select.Option>
            <Select.Option value="thacsi">Thạc sĩ</Select.Option>
            <Select.Option value="tiensi">Tiến sĩ</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          label={
            <span className="font-semibold">PHẠM VI HOẠT ĐỘNG CHUYÊN MÔN</span>
          }
          name="scope"
        >
          <TextArea
            rows={4}
            placeholder="Nhập phạm vi hoạt động"
            className="resize-none"
          />
        </Form.Item>
      </div>

      <p className="text-xs text-red-500">
        * Nhập đúng thông tin trên thẻ chứng chỉ hành nghề
      </p>
    </Form>
  );

  return (
    <Modal
      title={
        <div className="flex items-center gap-2 bg-[#4dd4c7] text-black font-bold text-lg px-4 py-2 -mx-6 -mt-5">
          {currentStep > 0 && (
            <LeftOutlined onClick={handleBack} className="cursor-pointer" />
          )}
          <span>{mode === "update" ? "CẬP NHẬT THÔNG TIN BÁC SĨ" : "KHAI BÁO THÔNG TIN BÁC SĨ"}</span>
        </div>
      }
      open={visible}
      onCancel={handleClose}
      footer={null}
      width={900}
      centered
      className="medical-declaration-modal"
    >
      <div className="py-4">
        {/* Steps Indicator */}
        <Steps current={currentStep} className="mb-8">
          <Step title="Khai Báo Thông Tin Bác Sĩ-1" />
          <Step title="Khai Báo Thông Tin Bác Sĩ-2" />
          <Step title="Khai Báo Thông Tin Bác Sĩ-3" />
        </Steps>

        {/* Form Content */}
        <div className="mt-6">
          {currentStep === 0 && renderStep1()}
          {currentStep === 1 && renderStep2()}
          {currentStep === 2 && renderStep3()}
        </div>

        {/* Navigation Buttons */}
        {currentStep < 2 && (
          <div className="flex justify-end mt-6">
            <Button
              type="primary"
              onClick={currentStep === 0 ? handleStep1Next : handleStep2Next}
              className="bg-[#1890ff] hover:bg-[#40a9ff] border-none px-8"
            >
              Tiếp theo
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default MedicalDeclarationModal;
