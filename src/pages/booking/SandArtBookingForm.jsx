import { useState, useEffect } from "react";
import {
  Button,
  Input,
  DatePicker,
  TimePicker,
  Checkbox,
  Form,
  Typography,
  Space,
  Card,
  message,
  Steps,
  Row,
  Col,
} from "antd";
import dayjs from "dayjs";
import "./SandArtBookingForm.css";

const { Title, Text } = Typography;
const { Step } = Steps;

const PRICE_MAP = {
  "Corporate Show": {
    "5 mins": 10000,
    "10–20 mins": 20000,
    "30–45 mins": 40000,
    "1 hour": 70000,
  },
  "Birthday / Wedding": {
    "5 mins": 8000,
    "10–20 mins": 15000,
    "30–45 mins": 30000,
    "1 hour": 60000,
  },
  "Movie / Music Launch": {
    "5 mins": 12000,
    "10–20 mins": 25000,
    "30–45 mins": 45000,
    "1 hour": 80000,
  },
  "Government Program": {
    "5 mins": 15000,
    "10–20 mins": 30000,
    "30–45 mins": 50000,
    "1 hour": 90000,
  },
  "Private Gathering": {
    "5 mins": 5000,
    "10–20 mins": 12000,
    "30–45 mins": 25000,
    "1 hour": 40000,
  },
};

const ADDON_PRICE = {
  "Live Sand Portrait of Chief Guest / Couple": 5000,
  "Storytelling (Company Journey / Couple’s Love Story / Brand Story)": 7000,
  "Customized Background Music Sync": 3000,
  "Branding Integration (Logos, Messages revealed in sand)": 6000,
};

export default function SandArtBookingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    eventType: "",
    duration: "",
    addons: [],
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    eventTime: "",
    venueCity: "",
    notes: "",
  });
  const [price, setPrice] = useState(0);

  useEffect(() => {
    let base = 0;
    if (formData.eventType && formData.duration) {
      base = PRICE_MAP[formData.eventType][formData.duration] || 0;
    }
    const addonsPrice = formData.addons.reduce(
      (acc, addon) => acc + (ADDON_PRICE[addon] || 0),
      0
    );
    setPrice(base + addonsPrice);
  }, [formData.eventType, formData.duration, formData.addons]);

  const handleChange = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleAddonToggle = (checkedValues) => {
    setFormData((prev) => ({ ...prev, addons: checkedValues }));
  };

  const handleSubmit = async () => {
    try {
      await fetch(
        "https://vrism.app.n8n.cloud/webhook-test/sandtricksbooking",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, price }),
        }
      );
      setStep(6);
      message.success("Booking submitted successfully!");
    } catch (error) {
      console.error("Booking failed:", error);
      message.error("Failed to submit booking. Please try again.");
    }
  };

  return (
    <Card className="booking-card">
      {/* Stepper */}
      {step < 6 && (
        <Steps current={step - 1} size="small" style={{ marginBottom: 24 }}>
          <Step title="Event" />
          <Step title="Duration" />
          <Step title="Add-ons" />
          <Step title="Details" />
          <Step title="Review" />
        </Steps>
      )}

      {/* Step 1 */}
      {step === 1 && (
        <Space direction="vertical" style={{ width: "100%" }}>
          <Title level={3}>Select Event Type</Title>
          {Object.keys(PRICE_MAP).map((event) => (
            <Button
              block
              key={event}
              type={formData.eventType === event ? "primary" : "default"}
              onClick={() => {
                handleChange("eventType", event);
                setStep(2);
              }}
            >
              {event}
            </Button>
          ))}
        </Space>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <Space direction="vertical" style={{ width: "100%" }}>
          <Title level={3}>Duration & Format</Title>
          {Object.keys(PRICE_MAP[formData.eventType] || {}).map((dur) => (
            <Button
              block
              key={dur}
              type={formData.duration === dur ? "primary" : "default"}
              onClick={() => {
                handleChange("duration", dur);
                setStep(3);
              }}
            >
              {dur}
            </Button>
          ))}
          <Button onClick={() => setStep(1)}>Back</Button>
        </Space>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <Space direction="vertical" style={{ width: "100%" }}>
          <Title level={3}>Add-ons / Customization</Title>
          <Checkbox.Group
            className="booking-checkbox-group"
            options={Object.keys(ADDON_PRICE).map((addon) => ({
              label: (
                <div className="addon-label">
                  <span>{addon}</span>
                  <span className="addon-price">+₹{ADDON_PRICE[addon]}</span>
                </div>
              ),
              value: addon,
            }))}
            value={formData.addons}
            onChange={handleAddonToggle}
          />
          <Space>
            <Button onClick={() => setStep(2)}>Back</Button>
            <Button type="primary" onClick={() => setStep(4)}>
              Next
            </Button>
          </Space>
        </Space>
      )}

      {/* Step 4 */}
      {step === 4 && (
        <Form layout="vertical" className="booking-form">
          <Title level={3}>Contact Details</Title>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item label="Name">
                <Input
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Email">
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item label="Phone">
                <Input
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Venue City">
                <Input
                  value={formData.venueCity}
                  onChange={(e) => handleChange("venueCity", e.target.value)}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item label="Event Date">
                <DatePicker
                  style={{ width: "100%" }}
                  value={formData.eventDate ? dayjs(formData.eventDate) : null}
                  onChange={(date, dateString) =>
                    handleChange("eventDate", dateString)
                  }
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Event Time">
                <TimePicker
                  style={{ width: "100%" }}
                  value={
                    formData.eventTime
                      ? dayjs(formData.eventTime, "HH:mm")
                      : null
                  }
                  onChange={(time, timeString) =>
                    handleChange("eventTime", timeString)
                  }
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item label="Notes">
            <Input.TextArea
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
            />
          </Form.Item>
          <Space>
            <Button onClick={() => setStep(3)}>Back</Button>
            <Button type="primary" onClick={() => setStep(5)}>
              Next
            </Button>
          </Space>
        </Form>
      )}

      {/* Step 5 */}
      {step === 5 && (
        <Space direction="vertical" style={{ width: "100%" }}>
          <Title level={3}>Review & Confirm</Title>
          <div className="booking-review">
            <Text>
              <strong>Event:</strong> {formData.eventType}
            </Text>
            <br />
            <Text>
              <strong>Duration:</strong> {formData.duration}
            </Text>
            <br />
            <Text>
              <strong>Add-ons:</strong>{" "}
              {formData.addons.join(", ") || "None"}
            </Text>
            <br />
            <Text>
              <strong>Estimated Price:</strong> ₹{price}
            </Text>
            <br />
            <Text>
              <strong>Name:</strong> {formData.name}
            </Text>
            <br />
            <Text>
              <strong>Email:</strong> {formData.email}
            </Text>
            <br />
            <Text>
              <strong>Phone:</strong> {formData.phone}
            </Text>
            <br />
            <Text>
              <strong>Date:</strong> {formData.eventDate}
            </Text>
            <br />
            <Text>
              <strong>Time:</strong> {formData.eventTime}
            </Text>
            <br />
            <Text>
              <strong>City:</strong> {formData.venueCity}
            </Text>
            <br />
            <Text>
              <strong>Notes:</strong> {formData.notes}
            </Text>
          </div>
          <Space>
            <Button onClick={() => setStep(4)}>Back</Button>
            <Button type="primary" onClick={handleSubmit}>
              Submit & Confirm
            </Button>
          </Space>
        </Space>
      )}

      {/* Step 6 */}
      {step === 6 && (
        <div className="booking-success">
          <Title level={3}>🎉 Your Sand Story is in the Making!</Title>
          <p>
            Our team will connect with you shortly to finalize details. Get ready
            for an unforgettable performance with{" "}
            <strong>Dr. Latha Maheswari</strong>.
          </p>
        </div>
      )}
    </Card>
  );
}
