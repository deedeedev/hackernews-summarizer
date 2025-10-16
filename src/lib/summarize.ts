export default async function summarize(ai: Ai, url: string, content: string) {
  const truncatedContent = content.split(" ").slice(0, 5500).join(" ");

  const doWork = async () => {
    const answer = await ai.run("@hf/mistral/mistral-7b-instruct-v0.2", {
      raw: true,
      messages: [
        {
          role: "user",
          content: `Summarize the following: ${truncatedContent}`,
        },
      ],
      lora: "cf-public-cnn-summarization",
    });

    return answer.response || "";
  };

  const maxRetries = 3;
  let retries = 0;

  do {
    try {
      const result = await doWork();
      console.log("Summarized:", url);
      return result;
    } catch (error) {
      console.log("Error summarizing:", url, (error as Error).message);
      retries += 1;
    }
  } while (retries < maxRetries);

  console.log("Error retries reached:", url);
  return `Unable to summarize. Max retries reached.`;
}
