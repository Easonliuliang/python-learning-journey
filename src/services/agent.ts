export interface CompressionParameters {
  profile: 'Light' | 'Standard' | 'Strong';
  options: {
    jpeg_quality?: number;
    target_size_mb?: number;
    dpi?: number;
  };
}

export const getCompressionParametersFromAI = async (prompt: string): Promise<CompressionParameters> => {
  console.log('--- AI Agent: Analyzing prompt ---');
  console.log(prompt);

  // Simulate API call delay to the LLM
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Mock LLM logic
  let parameters: CompressionParameters = {
    profile: 'Standard',
    options: {
      jpeg_quality: 75,
      dpi: 144,
    },
  };

  if (prompt.includes('5MB') || prompt.includes('school') || prompt.includes('thesis')) {
    parameters = {
      profile: 'Standard',
      options: {
        jpeg_quality: 60,
        target_size_mb: 5,
        dpi: 120,
      },
    };
  } else if (prompt.toLowerCase().includes('strong')) {
    parameters = {
      profile: 'Strong',
      options: {
        jpeg_quality: 40,
        dpi: 72,
      },
    };
  } else if (prompt.toLowerCase().includes('light')) {
    parameters = {
      profile: 'Light',
      options: {
        jpeg_quality: 90,
        dpi: 200,
      },
    };
  }

  console.log('--- AI Agent: LLM response (JSON) ---');
  console.log(JSON.stringify(parameters, null, 2));

  return parameters;
};
