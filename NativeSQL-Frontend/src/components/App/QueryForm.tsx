"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import Toggle from "../Common/Toggle";
import { AudioRecorder } from "react-audio-voice-recorder";
import LoadingDots from "../General/LoadingDots";
import Spinner from "../General/Spinner";
import upload from "../../../public/images/upload.svg";
import Image from "next/image";

const QueryForm = ({ setGeneratedContent }) => {
  const [transcribing, setTranscribing] = useState<boolean>(false);
  const [extracting, setExtracting] = useState<boolean>(false);
  const [generating, setGenerating] = useState<boolean>(false);
  const [isAudio, setIsAudio] = useState<boolean>(false);
  const [isFile, setIsFile] = useState<boolean>(false);
  const [data, setData] = useState({
    query: "",
    schema: "",
  });

  const handleAudioToggle = () => {
    setIsAudio(!isAudio);
  };

  const handleSchemaToggle = () => {
    setIsFile(!isFile);
  };

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const generateTranscription = async (audioFile: Blob) => {
    setTranscribing(true);

    // Create a new FormData object
    const formData = new FormData();

    // Append the audio file to the FormData object
    formData.append("file", audioFile as Blob, "audio.webm");

    try {
      // Send the multipart form data using axios
      const response = await axios.post("/api/translate", formData);

      // Update the query with the transcribed text
      setData({
        ...data,
        query: response.data.text,
      });
    } catch (error) {
      toast.error(`${error.response.data.error}`);
    } finally {
      setTranscribing(false);
    }
  };

  const generateColumn = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) return;
    const sqlFiles = event.target.files;

    setExtracting(true);

    // Create a new FormData object
    const formData = new FormData();

    // Append the SQL file to the FormData object
    Array.from(sqlFiles).forEach((file) => {
      formData.append("files[]", file); // Use the same field name for multiple files
    });

    try {
      // Send the multipart form data using axios
      const response = await axios.post("/api/columns", formData);

      // Transform the response to the desired format
      const formattedString = response.data.tables
        .map((table: any) => {
          const columns = table.columns.join(", ");
          return `${table.tableName}(${columns})`;
        })
        .join(", ");

      setData({
        ...data,
        schema: formattedString,
      });

      // Show the extracted columns
      setIsFile(false);
    } catch (error) {
      toast.error(`${error.response.data.error}`);
    } finally {
      setExtracting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGenerating(true);

    const prompt = `tables: ${data.schema}. question: ${data.query}`;

    try {
      const response = await axios.post(
        "/api/generate",
        { prompt },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      setGeneratedContent(response.data);
    } catch (error) {
      toast.error(`${error.response.data.error}`);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="gradient-box rounded-lg bg-dark-8 p-8 lg:col-span-4">
      <h2 className="pb-2 text-2xl font-bold text-white">Your Query</h2>
      <p className="pb-6">
        Drop in your query{" "}
        <span className="text-slate-500">(or your assignment)</span>.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col">
          <div className="flex justify-between pb-4">
            <label htmlFor="query">Query</label>
            <Toggle
              isChecked={isAudio}
              leftLabel="Text"
              rightLabel="Audio"
              onChange={handleAudioToggle}
            />
          </div>

          {transcribing ? (
            <div className="flex min-h-[160px] items-center justify-center rounded-lg border border-white/[0.12] bg-dark-7 px-5 py-3 text-white outline-none focus:border-purple">
              <Spinner />
            </div>
          ) : isAudio ? (
            <div className="flex min-h-[160px] items-center justify-center rounded-lg border border-white/[0.12]">
              <div>
                <AudioRecorder
                  onRecordingComplete={(audioBlob) =>
                    generateTranscription(audioBlob)
                  }
                />
              </div>
            </div>
          ) : (
            <textarea
              onChange={handleChange}
              value={data.query}
              name="query"
              placeholder="e.g. List down students with age above 20"
              className="min-h-[160px] rounded-lg border border-white/[0.12] bg-dark-7 px-5 py-3 text-white outline-none focus:border-purple custom-scrollbar"
              required
            />
          )}
        </div>
        <div className="pt-8">
          <h2 className="pb-2 text-2xl font-bold text-white">Your Schema</h2>
          <p className="pb-6">
            Drop in your schema{" "}
            <span className="text-slate-500">(or your table structure)</span>.
          </p>
          <div className="flex flex-col">
            <div className="flex justify-between pb-4">
              <label htmlFor="schema">Schema</label>
              <Toggle
                isChecked={isFile}
                leftLabel="Manual"
                rightLabel="File Upload"
                onChange={handleSchemaToggle}
              />
            </div>
            {extracting ? (
              <div className="flex min-h-[160px] items-center justify-center rounded-lg border border-white/[0.12] bg-dark-7 px-5 py-3 text-white outline-none focus:border-purple">
                <Spinner />
              </div>
            ) : isFile ? (
              <div className="flex min-h-[160px] items-center justify-center rounded-lg border border-white/[0.12]">
                <input
                  type="file"
                  onChange={generateColumn}
                  multiple
                  className="hidden max-w-[250px]"
                  id="file-upload"
                  accept=".sql"
                />
                <label
                  htmlFor="file-upload"
                  className="flex cursor-pointer flex-col items-center justify-center"
                >
                  <Image src={upload} height={40} width={40} alt="Upload" />

                  <span className="mt-2 text-gray-500">Upload Files</span>
                </label>
              </div>
            ) : (
              <textarea
                onChange={handleChange}
                value={data.schema}
                name="schema"
                placeholder="e.g. student(id, name, age)"
                className="min-h-[160px] rounded-lg border border-white/[0.12] bg-dark-7 px-5 py-3 text-white outline-none focus:border-purple custom-scrollbar"
                required
              />
            )}
          </div>
        </div>
        <button
          type="submit"
          className="hero-button-gradient mt-5 w-full rounded-lg px-7 py-3 text-center font-medium text-white duration-300 ease-in hover:opacity-80 disabled:cursor-not-allowed"
          disabled={transcribing || extracting || generating}
        >
          {generating ? <LoadingDots /> : "Generate"}
        </button>
      </form>
    </div>
  );
};

export default QueryForm;
