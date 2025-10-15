async function fetchCoin() {
    const apiKey = "CG-zhWbz3qYnbBv1TH3CraBwygP";
    const apiUrl = "https://api.coingecko.com/api/v3/";
    const apiUrlAddition = "coins/markets";
    const apiParams = {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: '8'
    }
    const queryParams = new URLSearchParams(apiParams).toString();
    const finalUrl = `${apiUrl}${apiUrlAddition}?${queryParams}`;
        try {
        const response = await fetch(finalUrl, {
            headers: {
                "x-cg-demo-api-key": apiKey
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
        
    } catch (error) {
        console.error('Error fetching coins:', error);
        throw error;
    }
}

export default fetchCoin;