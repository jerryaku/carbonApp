import React, { useState } from "react";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { QuestionMarkCircleIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../components/URLs";
import axios from "axios";

const Transaction: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [transactionPin, setTransactionPin] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Handle form submission
  const handleSubmit = () => {
    if (!/^\d{4}$/.test(transactionPin)) {
      return;
    }

    setLoading(true); // Set loading to true before the API call
    axios
      .post(`${BASE_URL}/transaction`, { transactionPin: transactionPin })
      .then((response) => {
        console.log(response.data);
        // Navigate to next page after successful response
        navigate("/mail");
      })
      .catch((error) => {
        console.error("There was an error!", error);
      })
      .finally(() => {
        setLoading(false); // Reset loading state
      });
  };

  // Handle transaction pin input
  const handleTransactionPinChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setTransactionPin(value);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between p-4">
      {/* Question Mark Icon */}
      <div className="absolute top-4 right-4 w-8 h-8 text-2xl cursor-pointer rounded-full flex items-center justify-center">
        <QuestionMarkCircleIcon className="h-6 w-6 text-gray-600" />
      </div>

      {/* Main Content */}
      <div className="flex flex-col gap-10 max-w-md mx-auto bg-white p-6">
        <h1 className="text-3xl font-bold text-center">
          Enter Transaction PIN
        </h1>
        <div className="flex flex-row gap-4 items-center justify-center">
          <span className="text-gray-500 text-xs sm:text-sm"></span>
          <p className="text-gray-700 text-xs sm:text-sm text-center">
            Enter your 4-digit transaction PIN.
          </p>
        </div>
        <hr className="my-4" />
        <form
          onSubmit={(e) => {
            e.preventDefault(); // Prevent the default form submission behavior
            handleSubmit();
          }}
          className="flex flex-col gap-6 sm:gap-9"
        >
          <label htmlFor="transactionPin" className="relative flex flex-col">
            <span className="text-sm font-semibold mb-1 flex">
              Transaction PIN
            </span>
            <input
              type={showPassword ? "text" : "password"}
              id="transactionPin"
              value={transactionPin}
              onChange={handleTransactionPinChange}
              className="border rounded-lg p-2 pr-10 bg-gray-200 text-sm sm:text-base"
              maxLength={4} // Transaction PIN is 4 digits
              required // Make this field required
            />
            <div
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer pt-5"
            >
              {showPassword ? (
                <EyeSlashIcon className="h-5 w-5 text-gray-500" />
              ) : (
                <EyeIcon className="h-5 w-5 text-gray-500" />
              )}
            </div>
          </label>
          <button
            type="submit"
            className={`bg-[#a3a3a3] text-white py-2 rounded-lg font-semibold transition text-sm sm:text-base ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify PIN"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Transaction;
