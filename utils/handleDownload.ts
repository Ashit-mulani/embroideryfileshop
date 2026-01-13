export const handleDownload = async (
  url: string,
  fileName?: string,
  setLoading?: (loading: boolean) => void,
): Promise<void> => {
  try {
    if (!url) {
      alert("No download URL provided.");
      return;
    }

    if (setLoading) {
      setLoading(true);
    }

    const response = await fetch(url, {
      method: "GET",
      mode: "cors",
      cache: "no-store",
      headers: {
        Accept: "application/octet-stream",
      },
    });

    if (!response.ok) {
      alert("Failed to download the file. Please try again.");
      return;
    }

    const blob = await response.blob();
    const link = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = link;
    a.download = fileName || "download";
    a.style.display = "none";
    a.className = "no-loader";

    document.body.appendChild(a);
    a.click();

    a.remove();
    URL.revokeObjectURL(link);
  } catch (error) {
    console.log(error);
    alert("Failed to download the file. Please try again.");
  } finally {
    if (setLoading) {
      setLoading(false);
    }
  }
};
