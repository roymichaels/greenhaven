export async function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  const jwt =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_PINATA_JWT) ||
    (typeof globalThis !== 'undefined' && globalThis.process?.env?.PINATA_JWT);

  if (!jwt) {
    throw new Error('PINATA_JWT is not set');
  }

  const response = await fetch(
    'https://api.pinata.cloud/pinning/pinFileToIPFS',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error(`Upload failed with status ${response.status}`);
  }

  const data = await response.json();
  if (!data.IpfsHash) {
    throw new Error('Upload failed: missing IpfsHash in response');
  }

  const url = `https://gateway.pinata.cloud/ipfs/${data.IpfsHash}`;
  return { url };
}
