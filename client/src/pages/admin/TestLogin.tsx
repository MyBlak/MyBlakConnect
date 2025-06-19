import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function TestLogin() {
  const [result, setResult] = useState("");

  const testLogin = async () => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "blakwears23@gmail.com",
          password: "BlakAdmin@8080#"
        }),
      });

      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));

      if (data.token) {
        localStorage.setItem("admin_token", data.token);
        setResult(prev => prev + "\n\nToken stored successfully!");
      }
    } catch (error) {
      setResult(`Error: ${error}`);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Login Test</h1>
      <Button onClick={testLogin} className="mb-4">
        Test Admin Login
      </Button>
      <pre className="bg-gray-100 p-4 rounded max-w-2xl">
        {result}
      </pre>
    </div>
  );
}