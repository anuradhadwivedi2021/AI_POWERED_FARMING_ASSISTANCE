/* CropSense AI — lightweight UI translator (Hindi / Marathi / English).
   Page text is authored in English; this swaps it to the language chosen in the navbar.
   window.APP_LANG is set in base.html. Use window.tr('English text') for strings built in JS.
   To add a string: add  "English text": ["hindi", "marathi"]  to DICT below.            */
(function () {
  'use strict';
  var LANG = window.APP_LANG || 'hi';
  var DICT = {
"Main": [
"मुख्य",
"मुख्य",
null
],
"Dashboard": [
"डैशबोर्ड",
"डॅशबोर्ड",
null
],
"My Profile": [
"मेरी प्रोफ़ाइल",
"माझी प्रोफाइल",
null
],
"Farming Tools": [
"खेती के उपकरण",
"शेती साधने",
null
],
"Smart Field": [
"स्मार्ट खेत",
"स्मार्ट शेत",
null
],
"Weather": [
"मौसम",
"हवामान",
null
],
"Crop Guide": [
"फसल गाइड",
"पीक मार्गदर्शन",
null
],
"Pest Detection": [
"कीट पहचान",
"कीड ओळख",
null
],
"AI Chatbot": [
"एआई चैटबॉट",
"एआय चॅटबॉट",
null
],
"Market & Finance": [
"बाज़ार और वित्त",
"बाजार आणि वित्त",
null
],
"Market Prices": [
"मंडी भाव",
"बाजार भाव",
null
],
"Expense Tracker": [
"खर्च ट्रैकर",
"खर्च ट्रॅकर",
null
],
"Resources": [
"संसाधन",
"संसाधने",
null
],
"Govt Schemes": [
"सरकारी योजनाएँ",
"सरकारी योजना",
null
],
"Farming Tips": [
"खेती सुझाव",
"शेती टिप्स",
null
],
"Your Smart Farming Assistant": [
"आपका स्मार्ट खेती सहायक",
"तुमचा स्मार्ट शेती सहाय्यक",
null
],
"Online • Powered by Gemini": [
"ऑनलाइन • Gemini द्वारा संचालित",
"ऑनलाइन • Gemini द्वारे समर्थित",
null
],
"🌐 Language": [
"🌐 भाषा",
"🌐 भाषा",
null
],
"Auto-detect — AI replies in your language automatically!": [
"ऑटो-डिटेक्ट — एआई आपकी भाषा में अपने आप जवाब देगा!",
"ऑटो-डिटेक्ट — एआय तुमच्या भाषेत आपोआप उत्तर देईल!",
null
],
"Hindi": [
"हिंदी",
"हिंदी",
null
],
"English": [
"अंग्रेज़ी",
"इंग्रजी",
null
],
"Hinglish": [
"हिंग्लिश",
"हिंग्लिश",
null
],
"Marathi": [
"मराठी",
"मराठी",
null
],
"Punjabi": [
"पंजाबी",
"पंजाबी",
null
],
"Gujarati": [
"गुजराती",
"गुजराती",
null
],
"Telugu": [
"तेलुगु",
"तेलुगू",
null
],
"Tamil": [
"तमिल",
"तमिळ",
null
],
"Bengali": [
"बंगाली",
"बंगाली",
null
],
"Kannada": [
"कन्नड़",
"कन्नड",
null
],
"⚡ Quick Topics": [
"⚡ त्वरित विषय",
"⚡ झटपट विषय",
null
],
"🌾 Wheat Fertilizer Guide": [
"🌾 गेहूँ खाद गाइड",
"🌾 गहू खत मार्गदर्शक",
null
],
"🍅 Tomato Disease Treatment": [
"🍅 टमाटर रोग उपचार",
"🍅 टोमॅटो रोग उपचार",
null
],
"🏛️ PM Kisan Scheme": [
"🏛️ पीएम किसान योजना",
"🏛️ पीएम किसान योजना",
null
],
"🌱 Kharif Season Crops": [
"🌱 खरीफ मौसम की फसलें",
"🌱 खरीप हंगामातील पिके",
null
],
"💧 Drip Irrigation Setup": [
"💧 ड्रिप सिंचाई सेटअप",
"💧 ठिबक सिंचन सेटअप",
null
],
"🌿 Organic Farming Tips": [
"🌿 जैविक खेती सुझाव",
"🌿 सेंद्रिय शेती टिप्स",
null
],
"📈 Increase Crop Yield": [
"📈 फसल उत्पादन बढ़ाएँ",
"📈 पीक उत्पादन वाढवा",
null
],
"🌍 Soil Health Card": [
"🌍 मृदा स्वास्थ्य कार्ड",
"🌍 मृदा आरोग्य पत्रिका",
null
],
"❄️ Frost Protection": [
"❄️ पाले से बचाव",
"❄️ दंवापासून संरक्षण",
null
],
"💰 When to Sell Crops": [
"💰 फसल कब बेचें",
"💰 पीक केव्हा विकावे",
null
],
"CropSense AI Assistant": [
"क्रॉपसेंस एआई सहायक",
"क्रॉपसेन्स एआय सहाय्यक",
null
],
"Online • Responds instantly": [
"ऑनलाइन • तुरंत जवाब",
"ऑनलाइन • त्वरित उत्तर",
null
],
"Clear chat": [
"चैट साफ़ करें",
"चॅट साफ करा",
null
],
"Today": [
"आज",
"आज",
null
],
"👋 Hello! I'm": [
"👋 नमस्ते! मैं हूँ",
"👋 नमस्कार! मी आहे",
null
],
"— your intelligent farming assistant!": [
"— आपका स्मार्ट खेती सहायक!",
"— तुमचा हुशार शेती सहाय्यक!",
null
],
"I can help you with:": [
"मैं इनमें मदद कर सकता हूँ:",
"मी यात मदत करू शकतो:",
null
],
"Crop recommendations": [
"फसल सुझाव",
"पीक शिफारसी",
null
],
"based on your soil & weather": [
"आपकी मिट्टी और मौसम के आधार पर",
"तुमच्या माती आणि हवामानानुसार",
null
],
"Pest & disease": [
"कीट और रोग",
"कीड आणि रोग",
null
],
"identification and treatment": [
"की पहचान और उपचार",
"ओळख आणि उपचार",
null
],
"Fertilizer": [
"खाद",
"खत",
null
],
"advice and dosage": [
"सलाह और मात्रा",
"सल्ला आणि मात्रा",
null
],
"Weather-based": [
"मौसम आधारित",
"हवामानावर आधारित",
null
],
"farming tips": [
"खेती सुझाव",
"शेती टिप्स",
null
],
"Government schemes": [
"सरकारी योजनाएँ",
"सरकारी योजना",
null
],
"and how to apply": [
"और आवेदन कैसे करें",
"आणि अर्ज कसा करावा",
null
],
"Market prices": [
"मंडी भाव",
"बाजार भाव",
null
],
"and best selling time": [
"और बेचने का सही समय",
"आणि विक्रीची योग्य वेळ",
null
],
"Ask me anything in": [
"मुझसे किसी भी भाषा में पूछें:",
"मला कोणत्याही भाषेत विचारा:",
null
],
"Hindi, English, Marathi or Punjabi!": [
"हिंदी, अंग्रेज़ी, मराठी या पंजाबी में!",
"हिंदी, इंग्रजी, मराठी किंवा पंजाबीत!",
null
],
"🌾 Black Soil Crop": [
"🌾 काली मिट्टी की फसल",
"🌾 काळ्या मातीतील पीक",
null
],
"🌸 Cotton Pests": [
"🌸 कपास के कीट",
"🌸 कापसावरील कीड",
null
],
"💳 KCC Loan": [
"💳 केसीसी लोन",
"💳 केसीसी कर्ज",
null
],
"🪱 Vermicompost": [
"🪱 केंचुआ खाद",
"🪱 गांडूळ खत",
null
],
"☀️ Solar Pump": [
"☀️ सोलर पंप",
"☀️ सोलर पंप",
null
],
"Voice Input": [
"बोलकर लिखें",
"आवाजाने लिहा",
null
],
"Ask anything about farming...": [
"खेती के बारे में कुछ भी पूछें...",
"शेतीबद्दल काहीही विचारा...",
null
],
"🌱 Crop Recommendation": [
"🌱 फसल सुझाव",
"🌱 पीक शिफारस",
null
],
"ML Model (99.55% accurate) + AI powered suggestions": [
"एमएल मॉडल (99.55% सटीक) + एआई सुझाव",
"एमएल मॉडेल (99.55% अचूक) + एआय सूचना",
null
],
"Enter Farm Details": [
"खेत का विवरण भरें",
"शेताचा तपशील भरा",
null
],
"More data = better accuracy": [
"जितनी ज़्यादा जानकारी, उतनी सटीकता",
"जितकी जास्त माहिती, तितकी अचूकता",
null
],
"Soil Health Card hai aapke paas?": [
"क्या आपके पास मृदा स्वास्थ्य कार्ड है?",
"तुमच्याकडे मृदा आरोग्य पत्रिका आहे का?",
"Do you have a Soil Health Card?"
],
"Govt card ki photo lo, N-P-K aur pH khud fill ho jaayenge": [
"सरकारी कार्ड की फोटो लें, N-P-K और pH अपने आप भर जाएँगे",
"सरकारी कार्डचा फोटो घ्या, N-P-K आणि pH आपोआप भरले जातील",
"Take a photo of the govt card — N-P-K and pH will fill in automatically"
],
"Card Ki Photo Upload Karo": [
"कार्ड की फोटो अपलोड करें",
"कार्डचा फोटो अपलोड करा",
"Upload Card Photo"
],
"ML Model (NPK)": [
"एमएल मॉडल (NPK)",
"एमएल मॉडेल (NPK)",
null
],
"Simple (Soil+Season)": [
"सरल (मिट्टी+मौसम)",
"सोपे (माती+हंगाम)",
null
],
"Nitrogen (N)": [
"नाइट्रोजन (N)",
"नायट्रोजन (N)",
null
],
"Phosphorus (P)": [
"फॉस्फोरस (P)",
"फॉस्फरस (P)",
null
],
"Potassium (K)": [
"पोटैशियम (K)",
"पोटॅशियम (K)",
null
],
"Temperature (°C)": [
"तापमान (°C)",
"तापमान (°C)",
null
],
"Humidity (%)": [
"नमी (%)",
"आर्द्रता (%)",
null
],
"pH Level": [
"pH स्तर",
"pH पातळी",
null
],
"Rainfall (mm/year)": [
"वर्षा (मिमी/वर्ष)",
"पाऊस (मिमी/वर्ष)",
null
],
"Quick Presets": [
"त्वरित प्रीसेट",
"झटपट प्रीसेट",
null
],
"Rice": [
"धान",
"भात",
null
],
"Wheat": [
"गेहूँ",
"गहू",
null
],
"Cotton": [
"कपास",
"कापूस",
null
],
"Banana": [
"केला",
"केळी",
null
],
"Chickpea": [
"चना",
"हरभरा",
null
],
"Sugarcane": [
"गन्ना",
"ऊस",
null
],
"Predict with ML Model (99.55% accurate)": [
"एमएल मॉडल से भविष्यवाणी करें (99.55% सटीक)",
"एमएल मॉडेलने अंदाज घ्या (99.55% अचूक)",
null
],
"Soil Type": [
"मिट्टी का प्रकार",
"मातीचा प्रकार",
null
],
"-- Select soil type --": [
"-- मिट्टी का प्रकार चुनें --",
"-- मातीचा प्रकार निवडा --",
null
],
"Alluvial Soil": [
"जलोढ़ मिट्टी",
"गाळाची माती",
null
],
"Black Cotton Soil": [
"काली कपास मिट्टी",
"काळी कापसाची माती",
null
],
"Red Soil": [
"लाल मिट्टी",
"लाल माती",
null
],
"Sandy Soil": [
"रेतीली मिट्टी",
"वालुकामय माती",
null
],
"Clay Soil": [
"चिकनी मिट्टी",
"चिकणमाती",
null
],
"Loamy Soil": [
"दोमट मिट्टी",
"पोयटा माती",
null
],
"Growing Season": [
"बुवाई का मौसम",
"लागवडीचा हंगाम",
null
],
"-- Select season --": [
"-- मौसम चुनें --",
"-- हंगाम निवडा --",
null
],
"Kharif (June – October)": [
"खरीफ (जून – अक्टूबर)",
"खरीप (जून – ऑक्टोबर)",
null
],
"Rabi (October – March)": [
"रबी (अक्टूबर – मार्च)",
"रब्बी (ऑक्टोबर – मार्च)",
null
],
"Zaid (March – June)": [
"जायद (मार्च – जून)",
"उन्हाळी (मार्च – जून)",
null
],
"Rainfall (mm/yr)": [
"वर्षा (मिमी/वर्ष)",
"पाऊस (मिमी/वर्ष)",
null
],
"State": [
"राज्य",
"राज्य",
null
],
"-- State --": [
"-- राज्य --",
"-- राज्य --",
null
],
"Maharashtra": [
"महाराष्ट्र",
"महाराष्ट्र",
null
],
"Punjab": [
"पंजाब",
"पंजाब",
null
],
"Uttar Pradesh": [
"उत्तर प्रदेश",
"उत्तर प्रदेश",
null
],
"Madhya Pradesh": [
"मध्य प्रदेश",
"मध्य प्रदेश",
null
],
"Rajasthan": [
"राजस्थान",
"राजस्थान",
null
],
"Gujarat": [
"गुजरात",
"गुजरात",
null
],
"Karnataka": [
"कर्नाटक",
"कर्नाटक",
null
],
"Tamil Nadu": [
"तमिलनाडु",
"तमिळनाडू",
null
],
"Andhra Pradesh": [
"आंध्र प्रदेश",
"आंध्र प्रदेश",
null
],
"West Bengal": [
"पश्चिम बंगाल",
"पश्चिम बंगाल",
null
],
"Bihar": [
"बिहार",
"बिहार",
null
],
"Haryana": [
"हरियाणा",
"हरियाणा",
null
],
"Get Recommendation": [
"सुझाव पाएँ",
"शिफारस मिळवा",
null
],
"Ready to Recommend!": [
"सुझाव के लिए तैयार!",
"शिफारशीसाठी तयार!",
null
],
"Choose ML Model for highest accuracy": [
"सबसे अधिक सटीकता के लिए एमएल मॉडल चुनें",
"सर्वाधिक अचूकतेसाठी एमएल मॉडेल निवडा",
null
],
"or Simple mode for quick suggestions": [
"या त्वरित सुझाव के लिए सरल मोड",
"किंवा झटपट सूचनांसाठी सोपा मोड",
null
],
"22 Crops": [
"22 फसलें",
"22 पिके",
null
],
"2200 Samples": [
"2200 नमूने",
"2200 नमुने",
null
],
"99.55% Accuracy": [
"99.55% सटीकता",
"99.55% अचूकता",
null
],
"Analyzing Your Data...": [
"आपका डेटा जाँचा जा रहा है...",
"तुमचा डेटा तपासला जात आहे...",
null
],
"ML Model processing 100 decision trees": [
"एमएल मॉडल 100 डिसीजन ट्री प्रोसेस कर रहा है",
"एमएल मॉडेल 100 डिसिजन ट्री प्रोसेस करत आहे",
null
],
"Top 3 Recommendations": [
"शीर्ष 3 सुझाव",
"शीर्ष 3 शिफारसी",
null
],
"Crop Details": [
"फसल विवरण",
"पिकाचा तपशील",
null
],
"Fertilizer Recommendation": [
"खाद सुझाव",
"खत शिफारस",
null
],
"Please fill all required fields!": [
"कृपया सभी ज़रूरी फ़ील्ड भरें!",
"कृपया सर्व आवश्यक माहिती भरा!",
null
],
"Good day, farmer 👋": [
"नमस्ते किसान भाई 👋",
"नमस्कार शेतकरी बंधू 👋",
null
],
"Welcome back,": [
"वापसी पर स्वागत है,",
"पुन्हा स्वागत,",
null
],
"Complete Profile →": [
"प्रोफ़ाइल पूरी करें →",
"प्रोफाइल पूर्ण करा →",
null
],
"CropSense AI is Active": [
"क्रॉपसेंस एआई सक्रिय है",
"क्रॉपसेन्स एआय सक्रिय आहे",
null
],
"Crop Searches": [
"फसल खोजें",
"पीक शोध",
null
],
"Total Expenses": [
"कुल खर्च",
"एकूण खर्च",
null
],
"Your Location": [
"आपका स्थान",
"तुमचे ठिकाण",
null
],
"Active": [
"सक्रिय",
"सक्रिय",
null
],
"AI Assistant": [
"एआई सहायक",
"एआय सहाय्यक",
null
],
"🌾 My Farm at a Glance": [
"🌾 मेरा खेत एक नज़र में",
"🌾 माझे शेत एका नजरेत",
null
],
"Stage": [
"चरण",
"टप्पा",
null
],
"Soil": [
"मिट्टी",
"माती",
null
],
"Irrigation": [
"सिंचाई",
"सिंचन",
null
],
"✏️ Edit farm details": [
"✏️ खेत का विवरण बदलें",
"✏️ शेताचा तपशील बदला",
null
],
"⚡ Quick Access": [
"⚡ त्वरित पहुँच",
"⚡ झटपट प्रवेश",
null
],
"Crop Recommendation": [
"फसल सुझाव",
"पीक शिफारस",
null
],
"AI suggests best crop for your soil": [
"एआई आपकी मिट्टी के लिए सबसे अच्छी फसल बताता है",
"एआय तुमच्या मातीसाठी सर्वोत्तम पीक सुचवते",
null
],
"Upload photo — AI detects disease": [
"फोटो अपलोड करें — एआई रोग पहचानता है",
"फोटो अपलोड करा — एआय रोग ओळखते",
null
],
"Ask farming questions anytime": [
"खेती के सवाल कभी भी पूछें",
"शेतीचे प्रश्न केव्हाही विचारा",
null
],
"Weather Forecast": [
"मौसम पूर्वानुमान",
"हवामान अंदाज",
null
],
"5-day forecast with farm tips": [
"खेती सुझावों के साथ 5 दिन का पूर्वानुमान",
"शेती टिप्ससह 5 दिवसांचा अंदाज",
null
],
"Live mandi prices — 35+ crops": [
"लाइव मंडी भाव — 35+ फसलें",
"थेट बाजार भाव — 35+ पिके",
null
],
"PM Kisan, Fasal Bima & more": [
"पीएम किसान, फसल बीमा और अन्य",
"पीएम किसान, पीक विमा आणि बरेच काही",
null
],
"Profit Calculator": [
"मुनाफ़ा कैलकुलेटर",
"नफा कॅल्क्युलेटर",
null
],
"Estimate your crop earnings": [
"अपनी फसल की कमाई का अनुमान लगाएँ",
"तुमच्या पिकाच्या कमाईचा अंदाज घ्या",
null
],
"🌾 Select Crop": [
"🌾 फसल चुनें",
"🌾 पीक निवडा",
null
],
"Soybean": [
"सोयाबीन",
"सोयाबीन",
null
],
"Tomato": [
"टमाटर",
"टोमॅटो",
null
],
"Onion": [
"प्याज़",
"कांदा",
null
],
"📐 Land (Acres)": [
"📐 ज़मीन (एकड़)",
"📐 जमीन (एकर)",
null
],
"💰 Total Cost (₹)": [
"💰 कुल लागत (₹)",
"💰 एकूण खर्च (₹)",
null
],
"📈 Calculate Profit": [
"📈 मुनाफ़ा निकालें",
"📈 नफा काढा",
null
],
"Expected Net Profit": [
"अपेक्षित शुद्ध मुनाफ़ा",
"अपेक्षित निव्वळ नफा",
null
],
"Total Revenue": [
"कुल आय",
"एकूण उत्पन्न",
null
],
"ROI": [
"निवेश पर लाभ (ROI)",
"गुंतवणुकीवर परतावा (ROI)",
null
],
"Expected Yield": [
"अपेक्षित उपज",
"अपेक्षित उत्पादन",
null
],
"Market Rate": [
"बाज़ार भाव",
"बाजार दर",
null
],
"Recent Crop Searches": [
"हाल की फसल खोजें",
"अलीकडील पीक शोध",
null
],
"Your latest recommendations": [
"आपके नवीनतम सुझाव",
"तुमच्या नवीनतम शिफारसी",
null
],
"Season": [
"मौसम",
"हंगाम",
null
],
"Date": [
"तारीख",
"तारीख",
null
],
"No searches yet!": [
"अभी तक कोई खोज नहीं!",
"अजून कोणताही शोध नाही!",
null
],
"to get started": [
"शुरू करने के लिए",
"सुरू करण्यासाठी",
null
],
"💰 Expense Tracker": [
"💰 खर्च ट्रैकर",
"💰 खर्च ट्रॅकर",
null
],
"Track your farm expenses — know your profit margin": [
"खेत का खर्च ट्रैक करें — मुनाफ़ा जानें",
"शेतीचा खर्च नोंदवा — नफा जाणून घ्या",
null
],
"Total Spent": [
"कुल खर्च",
"एकूण खर्च",
null
],
"Entries": [
"प्रविष्टियाँ",
"नोंदी",
null
],
"Avg per Entry": [
"प्रति प्रविष्टि औसत",
"प्रति नोंद सरासरी",
null
],
"Add New Expense": [
"नया खर्च जोड़ें",
"नवीन खर्च जोडा",
null
],
"Record your farm spending": [
"अपना खेती खर्च दर्ज करें",
"तुमचा शेती खर्च नोंदवा",
null
],
"📝 Expense Title": [
"📝 खर्च का शीर्षक",
"📝 खर्चाचे शीर्षक",
null
],
"e.g. Urea Fertilizer, Labour wages": [
"जैसे यूरिया खाद, मज़दूरी",
"उदा. युरिया खत, मजुरी",
null
],
"💵 Amount (₹)": [
"💵 राशि (₹)",
"💵 रक्कम (₹)",
null
],
"🏷️ Category": [
"🏷️ श्रेणी",
"🏷️ प्रकार",
null
],
"-- Select --": [
"-- चुनें --",
"-- निवडा --",
null
],
"🌱 Seeds": [
"🌱 बीज",
"🌱 बियाणे",
null
],
"💊 Fertilizer": [
"💊 खाद",
"💊 खत",
null
],
"🧪 Pesticide": [
"🧪 कीटनाशक",
"🧪 कीटकनाशक",
null
],
"💧 Irrigation": [
"💧 सिंचाई",
"💧 सिंचन",
null
],
"👷 Labour": [
"👷 मज़दूरी",
"👷 मजुरी",
null
],
"🚜 Machinery": [
"🚜 मशीनरी",
"🚜 यंत्रसामग्री",
null
],
"🚚 Transport": [
"🚚 परिवहन",
"🚚 वाहतूक",
null
],
"📦 Other": [
"📦 अन्य",
"📦 इतर",
null
],
"✅ Save Expense": [
"✅ खर्च सेव करें",
"✅ खर्च सेव्ह करा",
null
],
"Category Breakdown": [
"श्रेणीवार विवरण",
"प्रकारानुसार विभागणी",
null
],
"No expenses added yet": [
"अभी तक कोई खर्च नहीं जोड़ा",
"अजून खर्च जोडला नाही",
null
],
"All Expenses": [
"सभी खर्च",
"सर्व खर्च",
null
],
"No Expenses Yet!": [
"अभी कोई खर्च नहीं!",
"अजून खर्च नाही!",
null
],
"Add your first farm expense using the form on the left": [
"बाईं ओर के फ़ॉर्म से अपना पहला खर्च जोड़ें",
"डावीकडील फॉर्म वापरून तुमचा पहिला खर्च जोडा",
null
],
"Sign In": [
"लॉगिन करें",
"लॉगिन करा",
null
],
"Get Started Free →": [
"मुफ़्त शुरू करें →",
"मोफत सुरू करा →",
null
],
"AI-Powered Precision Agriculture": [
"एआई-संचालित सटीक खेती",
"एआय-आधारित अचूक शेती",
null
],
"Farm Smarter,": [
"स्मार्ट खेती करें,",
"स्मार्ट शेती करा,",
null
],
"Earn": [
"ज़्यादा",
"जास्त",
null
],
"More.": [
"कमाएँ।",
"कमवा.",
null
],
"CropSense AI gives every farmer access to expert-level crop recommendations, real-time pest detection, live market prices, and government scheme guidance — all in one powerful platform.": [
"CropSense AI हर किसान को फसल सुझाव, कीट पहचान, लाइव मंडी भाव और सरकारी योजनाओं की जानकारी — सब एक ही प्लेटफ़ॉर्म पर देता है।",
"CropSense AI प्रत्येक शेतकऱ्याला पीक शिफारसी, कीड ओळख, थेट बाजार भाव आणि सरकारी योजनांची माहिती — सर्व एकाच व्यासपीठावर देते.",
null
],
"🚀 Start for Free": [
"🚀 मुफ़्त शुरू करें",
"🚀 मोफत सुरू करा",
null
],
"Sign In →": [
"लॉगिन करें →",
"लॉगिन करा →",
null
],
"AI Features": [
"एआई सुविधाएँ",
"एआय वैशिष्ट्ये",
null
],
"AI Support": [
"एआई सहायता",
"एआय सहाय्य",
null
],
"AI-Powered Farming": [
"एआई-संचालित खेती",
"एआय-आधारित शेती",
null
],
"Making every farmer a smart farmer": [
"हर किसान को स्मार्ट किसान बनाना",
"प्रत्येक शेतकऱ्याला स्मार्ट शेतकरी बनवणे",
null
],
"Crop Recommended!": [
"फसल सुझाई गई!",
"पीक सुचवले!",
null
],
"Wheat — Perfect for your soil": [
"गेहूँ — आपकी मिट्टी के लिए उत्तम",
"गहू — तुमच्या मातीसाठी उत्तम",
null
],
"Market Price": [
"मंडी भाव",
"बाजार भाव",
null
],
"Wheat ₹2,150/qt ▲ +50": [
"गेहूँ ₹2,150/क्विंटल ▲ +50",
"गहू ₹2,150/क्विंटल ▲ +50",
null
],
"AI Chatbot Ready": [
"एआई चैटबॉट तैयार",
"एआय चॅटबॉट तयार",
null
],
"Ask in Hindi or English": [
"हिंदी या अंग्रेज़ी में पूछें",
"हिंदी किंवा इंग्रजीत विचारा",
null
],
"✨ Everything You Need": [
"✨ वह सब जो आपको चाहिए",
"✨ तुम्हाला हवे ते सर्व",
null
],
"One Platform, All Solutions": [
"एक प्लेटफ़ॉर्म, सारे समाधान",
"एक व्यासपीठ, सर्व उपाय",
null
],
"From seed to sale — CropSense AI guides you at every step of farming.": [
"बीज से बिक्री तक — क्रॉपसेंस एआई खेती के हर कदम पर आपका मार्गदर्शन करता है।",
"बियाण्यापासून विक्रीपर्यंत — क्रॉपसेन्स एआय शेतीच्या प्रत्येक टप्प्यावर तुमचे मार्गदर्शन करते.",
null
],
"AI analyzes your soil type, weather conditions and season to suggest the most profitable crop.": [
"एआई आपकी मिट्टी, मौसम और सीज़न के आधार पर सबसे मुनाफ़े वाली फसल सुझाता है।",
"एआय तुमची माती, हवामान आणि हंगाम पाहून सर्वात फायदेशीर पीक सुचवते.",
null
],
"Try it free →": [
"मुफ़्त आज़माएँ →",
"मोफत वापरून पहा →",
null
],
"Pest & Disease Detection": [
"कीट और रोग पहचान",
"कीड आणि रोग ओळख",
null
],
"Upload a photo of your plant leaf — our AI instantly identifies diseases and suggests treatment.": [
"पत्ते की फोटो अपलोड करें — एआई रोग पहचानकर उपचार सुझाता है।",
"पानाचा फोटो अपलोड करा — एआय रोग ओळखून उपचार सुचवते.",
null
],
"Multilingual AI Chatbot": [
"बहुभाषी एआई चैटबॉट",
"बहुभाषिक एआय चॅटबॉट",
null
],
"Ask farming questions in Hindi, English, Marathi or Punjabi — get expert answers instantly.": [
"हिंदी, अंग्रेज़ी, मराठी या पंजाबी में खेती के सवाल पूछें — तुरंत विशेषज्ञ जवाब पाएँ।",
"हिंदी, इंग्रजी, मराठी किंवा पंजाबीत शेतीचे प्रश्न विचारा — तत्काळ तज्ज्ञ उत्तरे मिळवा.",
null
],
"Live Market Prices": [
"लाइव मंडी भाव",
"थेट बाजार भाव",
null
],
"Real-time mandi prices for 35+ vegetables, fruits, grains and spices — updated daily.": [
"35+ सब्ज़ियों, फलों, अनाज और मसालों के रियल-टाइम मंडी भाव — रोज़ अपडेट।",
"35+ भाज्या, फळे, धान्य आणि मसाल्यांचे रिअल-टाइम बाजार भाव — दररोज अद्ययावत.",
null
],
"Weather + Smart Alerts": [
"मौसम + स्मार्ट अलर्ट",
"हवामान + स्मार्ट अलर्ट",
null
],
"5-day weather forecast with AI-powered farming tips tailored to current conditions.": [
"एआई खेती सुझावों के साथ 5 दिन का मौसम पूर्वानुमान।",
"एआय शेती टिप्ससह 5 दिवसांचा हवामान अंदाज.",
null
],
"Government Schemes": [
"सरकारी योजनाएँ",
"सरकारी योजना",
null
],
"PM Kisan, Fasal Bima, Kisan Credit Card — all 12+ government schemes with direct apply links.": [
"पीएम किसान, फसल बीमा, किसान क्रेडिट कार्ड — सभी 12+ सरकारी योजनाएँ सीधे आवेदन लिंक के साथ।",
"पीएम किसान, पीक विमा, किसान क्रेडिट कार्ड — सर्व 12+ सरकारी योजना थेट अर्ज लिंकसह.",
null
],
"⚡ Simple Process": [
"⚡ आसान प्रक्रिया",
"⚡ सोपी प्रक्रिया",
null
],
"Get Started in 4 Steps": [
"4 आसान चरणों में शुरू करें",
"4 सोप्या टप्प्यांत सुरू करा",
null
],
"Up and running in under 2 minutes — completely free.": [
"2 मिनट से कम में शुरू — बिल्कुल मुफ़्त।",
"2 मिनिटांत सुरू — पूर्णपणे मोफत.",
null
],
"Create Account": [
"खाता बनाएँ",
"खाते तयार करा",
null
],
"Sign up free — takes less than a minute": [
"मुफ़्त साइन अप करें — एक मिनट से भी कम",
"मोफत साइन अप करा — एका मिनिटापेक्षा कमी वेळ",
null
],
"Enter Details": [
"विवरण भरें",
"तपशील भरा",
null
],
"Add your location, soil type and crop info": [
"अपना स्थान, मिट्टी का प्रकार और फसल की जानकारी जोड़ें",
"तुमचे ठिकाण, मातीचा प्रकार आणि पिकाची माहिती जोडा",
null
],
"Get AI Insights": [
"एआई सुझाव पाएँ",
"एआय सूचना मिळवा",
null
],
"Receive smart recommendations instantly": [
"तुरंत स्मार्ट सुझाव पाएँ",
"त्वरित स्मार्ट शिफारसी मिळवा",
null
],
"Grow & Profit": [
"बढ़ें और कमाएँ",
"वाढवा आणि कमवा",
null
],
"Make data-driven decisions, earn more": [
"डेटा आधारित फैसले लें, ज़्यादा कमाएँ",
"डेटावर आधारित निर्णय घ्या, जास्त कमवा",
null
],
"100% Free — No credit card required": [
"100% मुफ़्त — क्रेडिट कार्ड की ज़रूरत नहीं",
"100% मोफत — क्रेडिट कार्डची गरज नाही",
null
],
"Ready to Farm Smarter?": [
"स्मार्ट खेती के लिए तैयार?",
"स्मार्ट शेतीसाठी तयार?",
null
],
"Join thousands of farmers already using CropSense AI": [
"हज़ारों किसानों के साथ जुड़ें जो क्रॉपसेंस एआई इस्तेमाल कर रहे हैं",
"क्रॉपसेन्स एआय वापरणाऱ्या हजारो शेतकऱ्यांसोबत सामील व्हा",
null
],
"🚀 Get Started for Free": [
"🚀 मुफ़्त शुरू करें",
"🚀 मोफत सुरू करा",
null
],
"Made with 💚 for Indian Farmers": [
"भारतीय किसानों के लिए 💚 से बनाया",
"भारतीय शेतकऱ्यांसाठी 💚 ने बनवले",
null
],
"The Future of": [
"भारतीय खेती का",
"भारतीय शेतीचे",
null
],
"Indian Farming": [
"भविष्य",
"भविष्य",
null
],
"is Here.": [
"आ गया है।",
"आले आहे.",
null
],
"AI-powered tools that help every farmer grow smarter, earn more, and waste less.": [
"एआई टूल्स जो हर किसान को स्मार्ट खेती, ज़्यादा कमाई और कम बर्बादी में मदद करते हैं।",
"एआय साधने जी प्रत्येक शेतकऱ्याला स्मार्ट शेती, जास्त कमाई आणि कमी नासाडीसाठी मदत करतात.",
null
],
"Smart Crop Recommendations": [
"स्मार्ट फसल सुझाव",
"स्मार्ट पीक शिफारसी",
null
],
"Based on soil, weather & season": [
"मिट्टी, मौसम और सीज़न के आधार पर",
"माती, हवामान आणि हंगामानुसार",
null
],
"Instant Pest Detection": [
"तुरंत कीट पहचान",
"त्वरित कीड ओळख",
null
],
"Upload photo — AI diagnoses instantly": [
"फोटो अपलोड करें — एआई तुरंत जाँचता है",
"फोटो अपलोड करा — एआय त्वरित तपासते",
null
],
"35+ commodities updated daily": [
"35+ वस्तुएँ, रोज़ अपडेट",
"35+ वस्तू, दररोज अद्ययावत",
null
],
"Create Account 🌱": [
"खाता बनाएँ 🌱",
"खाते तयार करा 🌱",
null
],
"Join CropSense AI — start farming smarter today": [
"क्रॉपसेंस एआई से जुड़ें — आज से स्मार्ट खेती शुरू करें",
"क्रॉपसेन्स एआयमध्ये सामील व्हा — आजपासून स्मार्ट शेती सुरू करा",
null
],
"Welcome Back 👋": [
"वापसी पर स्वागत है 👋",
"पुन्हा स्वागत 👋",
null
],
"Sign in to your CropSense AI account": [
"अपने क्रॉपसेंस एआई खाते में लॉगिन करें",
"तुमच्या क्रॉपसेन्स एआय खात्यात लॉगिन करा",
null
],
"Full Name": [
"पूरा नाम",
"पूर्ण नाव",
null
],
"e.g. Ramesh Kumar": [
"जैसे रमेश कुमार",
"उदा. रमेश कुमार",
null
],
"Email Address": [
"ईमेल पता",
"ईमेल पत्ता",
null
],
"Password": [
"पासवर्ड",
"पासवर्ड",
null
],
"Create a strong password": [
"मज़बूत पासवर्ड बनाएँ",
"मजबूत पासवर्ड तयार करा",
null
],
"Phone (Optional)": [
"फ़ोन (वैकल्पिक)",
"फोन (पर्यायी)",
null
],
"Location": [
"स्थान",
"ठिकाण",
null
],
"Pune, Maharashtra": [
"पुणे, महाराष्ट्र",
"पुणे, महाराष्ट्र",
null
],
"🚀 Create My Account": [
"🚀 मेरा खाता बनाएँ",
"🚀 माझे खाते तयार करा",
null
],
"Your password": [
"आपका पासवर्ड",
"तुमचा पासवर्ड",
null
],
"🔑 Sign In to CropSense AI": [
"🔑 क्रॉपसेंस एआई में लॉगिन करें",
"🔑 क्रॉपसेन्स एआयमध्ये लॉगिन करा",
null
],
"Create one free →": [
"मुफ़्त खाता बनाएँ →",
"मोफत खाते तयार करा →",
null
],
"Sign in →": [
"लॉगिन करें →",
"लॉगिन करा →",
null
],
"🔒 Secure": [
"🔒 सुरक्षित",
"🔒 सुरक्षित",
null
],
"✅ Free Forever": [
"✅ हमेशा मुफ़्त",
"✅ कायम मोफत",
null
],
"🇮🇳 Made for India": [
"🇮🇳 भारत के लिए बना",
"🇮🇳 भारतासाठी बनवलेले",
null
],
"📊 Live Market Prices": [
"📊 लाइव मंडी भाव",
"📊 थेट बाजार भाव",
null
],
"Real-time mandi rates — updated daily for Indian markets": [
"रियल-टाइम मंडी भाव — भारतीय बाज़ारों के लिए रोज़ अपडेट",
"रिअल-टाइम बाजार दर — भारतीय बाजारांसाठी दररोज अद्ययावत",
null
],
"Today's Date": [
"आज की तारीख",
"आजची तारीख",
null
],
"Commodities": [
"वस्तुएँ",
"वस्तू",
null
],
"Last Updated": [
"अंतिम अपडेट",
"शेवटचे अपडेट",
null
],
"🕐 When Should I Sell? — AI Sell-Timing Advisor": [
"🕐 कब बेचूँ? — एआई बिक्री समय सलाहकार",
"🕐 केव्हा विकू? — एआय विक्री वेळ सल्लागार",
null
],
"Know the best time to sell, based on weather + price trends": [
"मौसम और भाव के रुझान के आधार पर बेचने का सही समय जानें",
"हवामान आणि भावाच्या कलानुसार विक्रीची योग्य वेळ जाणून घ्या",
null
],
"🌾 Crop": [
"🌾 फसल",
"🌾 पीक",
null
],
"-- Select crop --": [
"-- फसल चुनें --",
"-- पीक निवडा --",
null
],
"⚖️ Quantity": [
"⚖️ मात्रा",
"⚖️ प्रमाण",
null
],
"📏 Unit": [
"📏 इकाई",
"📏 एकक",
null
],
"Quintal": [
"क्विंटल",
"क्विंटल",
null
],
"🔮 Get Advice": [
"🔮 सलाह लें",
"🔮 सल्ला मिळवा",
null
],
"⏳ Checking weather and price trends...": [
"⏳ मौसम और भाव के रुझान जाँचे जा रहे हैं...",
"⏳ हवामान आणि भावाचे कल तपासत आहे...",
null
],
"LIVE": [
"लाइव",
"थेट",
null
],
"Search commodity... e.g. Wheat, Tomato, Onion": [
"वस्तु खोजें... जैसे गेहूँ, टमाटर, प्याज़",
"वस्तू शोधा... उदा. गहू, टोमॅटो, कांदा",
null
],
"🗺️ All States": [
"🗺️ सभी राज्य",
"🗺️ सर्व राज्ये",
null
],
"Kerala": [
"केरल",
"केरळ",
null
],
"🌾 All (35+)": [
"🌾 सभी (35+)",
"🌾 सर्व (35+)",
null
],
"🌾 Grains": [
"🌾 अनाज",
"🌾 धान्य",
null
],
"🥦 Vegetables": [
"🥦 सब्ज़ियाँ",
"🥦 भाज्या",
null
],
"🍎 Fruits": [
"🍎 फल",
"🍎 फळे",
null
],
"🫘 Pulses": [
"🫘 दालें",
"🫘 कडधान्ये",
null
],
"🌶️ Spices": [
"🌶️ मसाले",
"🌶️ मसाले",
null
],
"No results found!": [
"कोई परिणाम नहीं मिला!",
"कोणताही निकाल सापडला नाही!",
null
],
"Try a different search term or filter": [
"दूसरा शब्द या फ़िल्टर आज़माएँ",
"वेगळा शब्द किंवा फिल्टर वापरून पहा",
null
],
"🐛 AI Pest & Disease Detection": [
"🐛 एआई कीट और रोग पहचान",
"🐛 एआय कीड आणि रोग ओळख",
null
],
"Upload a plant photo — AI gives a preliminary guess with a confidence level. Not a final diagnosis.": [
"पौधे की फोटो अपलोड करें — एआई भरोसे के स्तर के साथ शुरुआती अनुमान देता है। यह अंतिम निदान नहीं है।",
"वनस्पतीचा फोटो अपलोड करा — एआय विश्वासार्हतेच्या पातळीसह प्राथमिक अंदाज देते. हे अंतिम निदान नाही.",
null
],
"Powered by Gemini Vision AI": [
"Gemini Vision एआई द्वारा संचालित",
"Gemini Vision एआय द्वारे समर्थित",
null
],
"Upload Plant Photo": [
"पौधे की फोटो अपलोड करें",
"वनस्पतीचा फोटो अपलोड करा",
null
],
"Clear leaf photo gives best results": [
"साफ़ पत्ते की फोटो से बेहतर नतीजे मिलते हैं",
"स्पष्ट पानाच्या फोटोने चांगले निकाल मिळतात",
null
],
"Click to Upload or Drag & Drop": [
"अपलोड करने के लिए क्लिक करें या खींचकर छोड़ें",
"अपलोड करण्यासाठी क्लिक करा किंवा ड्रॅग करा",
null
],
"Take a close-up photo of the affected leaf": [
"प्रभावित पत्ते की क्लोज़-अप फोटो लें",
"बाधित पानाचा क्लोज-अप फोटो घ्या",
null
],
"Max 5MB": [
"अधिकतम 5MB",
"कमाल 5MB",
null
],
"📷 Change Photo": [
"📷 फोटो बदलें",
"📷 फोटो बदला",
null
],
"🌱 Crop Type (Optional)": [
"🌱 फसल का प्रकार (वैकल्पिक)",
"🌱 पिकाचा प्रकार (पर्यायी)",
null
],
"-- Select crop for better accuracy --": [
"-- बेहतर सटीकता के लिए फसल चुनें --",
"-- चांगल्या अचूकतेसाठी पीक निवडा --",
null
],
"Potato": [
"आलू",
"बटाटा",
null
],
"Rice / Paddy": [
"धान",
"भात",
null
],
"Maize / Corn": [
"मक्का",
"मका",
null
],
"Chilli / Pepper": [
"मिर्च",
"मिरची",
null
],
"Other": [
"अन्य",
"इतर",
null
],
"🔍 Detect Disease Now": [
"🔍 अभी रोग पहचानें",
"🔍 आता रोग ओळखा",
null
],
"HOW IT WORKS": [
"यह कैसे काम करता है",
"हे कसे कार्य करते",
null
],
"Upload a clear photo of the affected plant leaf": [
"प्रभावित पत्ते की साफ़ फोटो अपलोड करें",
"बाधित पानाचा स्पष्ट फोटो अपलोड करा",
null
],
"AI analyzes the image using Gemini Vision": [
"एआई Gemini Vision से फोटो का विश्लेषण करता है",
"एआय Gemini Vision ने फोटोचे विश्लेषण करते",
null
],
"Get a likely issue, confidence level & safe first steps": [
"संभावित समस्या, भरोसे का स्तर और सुरक्षित शुरुआती कदम पाएँ",
"संभाव्य समस्या, विश्वासार्हता पातळी आणि सुरक्षित पहिली पावले मिळवा",
null
],
"Ready to Analyze!": [
"जाँच के लिए तैयार!",
"तपासणीसाठी तयार!",
null
],
"Upload a plant photo on the left": [
"बाईं ओर पौधे की फोटो अपलोड करें",
"डावीकडे वनस्पतीचा फोटो अपलोड करा",
null
],
"and our AI will detect any disease or pest instantly": [
"और हमारा एआई किसी भी रोग या कीट को तुरंत पहचान लेगा",
"आणि आमचे एआय कोणताही रोग किंवा कीड त्वरित ओळखेल",
null
],
"Analyzing Your Plant...": [
"आपके पौधे की जाँच हो रही है...",
"तुमच्या वनस्पतीची तपासणी सुरू आहे...",
null
],
"AI is examining the image for diseases and pests": [
"एआई फोटो में रोग और कीट देख रहा है",
"एआय फोटोमध्ये रोग आणि कीड तपासत आहे",
null
],
"Processing image": [
"फोटो प्रोसेस हो रही है",
"फोटो प्रोसेस होत आहे",
null
],
"Running AI model": [
"एआई मॉडल चल रहा है",
"एआय मॉडेल चालू आहे",
null
],
"Generating report": [
"रिपोर्ट बन रही है",
"अहवाल तयार होत आहे",
null
],
"⚠️ This is a preliminary AI aid based on one photo, not a diagnosis. Confirm with a local agri expert / KVK (Krishi Vigyan Kendra) before spraying or buying any chemical.": [
"⚠️ यह एक फोटो पर आधारित शुरुआती एआई सहायता है, निदान नहीं। कोई भी दवा छिड़कने या खरीदने से पहले स्थानीय कृषि विशेषज्ञ / केवीके (कृषि विज्ञान केंद्र) से पुष्टि करें।",
"⚠️ ही एका फोटोवर आधारित प्राथमिक एआय मदत आहे, निदान नाही. कोणतेही रसायन फवारण्यापूर्वी किंवा खरेदी करण्यापूर्वी स्थानिक कृषी तज्ज्ञ / केव्हीके (कृषी विज्ञान केंद्र) कडून खात्री करा.",
null
],
"Treatment Plan": [
"उपचार योजना",
"उपचार योजना",
null
],
"Prevention & Control": [
"रोकथाम और नियंत्रण",
"प्रतिबंध आणि नियंत्रण",
null
],
"👤 My Farmer Profile": [
"👤 मेरी किसान प्रोफ़ाइल",
"👤 माझी शेतकरी प्रोफाइल",
null
],
"Yeh jaankari bharo taaki AI tumhe better personalized advice de sake.": [
"यह जानकारी भरें ताकि एआई आपको बेहतर सलाह दे सके।",
"ही माहिती भरा म्हणजे एआय तुम्हाला चांगला सल्ला देऊ शकेल.",
"Fill in this information so the AI can give you better personalized advice."
],
"Unsaved changes": [
"बिना सेव किए बदलाव",
"सेव्ह न केलेले बदल",
null
],
"🧑 Basic Info": [
"🧑 बुनियादी जानकारी",
"🧑 मूलभूत माहिती",
null
],
"Name": [
"नाम",
"नाव",
null
],
"Naam zaroori hai.": [
"नाम ज़रूरी है।",
"नाव आवश्यक आहे.",
"Name is required."
],
"Phone": [
"फ़ोन",
"फोन",
null
],
"10-digit mobile number": [
"10 अंकों का मोबाइल नंबर",
"10 अंकी मोबाईल नंबर",
null
],
"Sahi 10-digit mobile number daalo.": [
"सही 10 अंकों का मोबाइल नंबर डालें।",
"बरोबर 10 अंकी मोबाईल नंबर टाका.",
"Enter a valid 10-digit mobile number."
],
"Location (village/city)": [
"स्थान (गाँव/शहर)",
"ठिकाण (गाव/शहर)",
null
],
"e.g. Pune, Maharashtra": [
"जैसे पुणे, महाराष्ट्र",
"उदा. पुणे, महाराष्ट्र",
null
],
"Preferred Language": [
"पसंदीदा भाषा",
"पसंतीची भाषा",
null
],
"🌾 Farm Details": [
"🌾 खेत का विवरण",
"🌾 शेताचा तपशील",
null
],
"Farm Location / Address": [
"खेत का स्थान / पता",
"शेताचे ठिकाण / पत्ता",
null
],
"Khet ka address ya village": [
"खेत का पता या गाँव",
"शेताचा पत्ता किंवा गाव",
"Farm address or village"
],
"📍 Use my location": [
"📍 मेरा स्थान इस्तेमाल करें",
"📍 माझे ठिकाण वापरा",
null
],
"Land Size (acres)": [
"ज़मीन का आकार (एकड़)",
"जमिनीचा आकार (एकर)",
null
],
"Current Crop": [
"मौजूदा फसल",
"सध्याचे पीक",
null
],
"e.g. Soybean, Wheat": [
"जैसे सोयाबीन, गेहूँ",
"उदा. सोयाबीन, गहू",
null
],
"Crop Stage": [
"फसल की अवस्था",
"पिकाची अवस्था",
null
],
"💧 Irrigation available hai": [
"💧 सिंचाई उपलब्ध है",
"💧 सिंचन उपलब्ध आहे",
"💧 Irrigation available"
],
"💾 Save Profile": [
"💾 प्रोफ़ाइल सेव करें",
"💾 प्रोफाइल सेव्ह करा",
null
],
"🏛️ Government Schemes": [
"🏛️ सरकारी योजनाएँ",
"🏛️ सरकारी योजना",
null
],
"All farmer welfare schemes — eligibility, benefits & direct apply links": [
"किसान कल्याण की सभी योजनाएँ — पात्रता, लाभ और सीधे आवेदन लिंक",
"शेतकरी कल्याणाच्या सर्व योजना — पात्रता, लाभ आणि थेट अर्ज लिंक",
null
],
"Active Schemes": [
"सक्रिय योजनाएँ",
"सक्रिय योजना",
null
],
"Annual Benefit": [
"वार्षिक लाभ",
"वार्षिक लाभ",
null
],
"Govt. Verified": [
"सरकार द्वारा सत्यापित",
"सरकारद्वारे सत्यापित",
null
],
"Search schemes... e.g. PM Kisan, Solar Pump, Insurance": [
"योजनाएँ खोजें... जैसे पीएम किसान, सोलर पंप, बीमा",
"योजना शोधा... उदा. पीएम किसान, सोलर पंप, विमा",
null
],
"🌾 All Schemes": [
"🌾 सभी योजनाएँ",
"🌾 सर्व योजना",
null
],
"💰 Income Support": [
"💰 आय सहायता",
"💰 उत्पन्न सहाय्य",
null
],
"🛡️ Insurance": [
"🛡️ बीमा",
"🛡️ विमा",
null
],
"🏦 Loans & Credit": [
"🏦 ऋण और क्रेडिट",
"🏦 कर्ज आणि पतपुरवठा",
null
],
"🚜 Equipment": [
"🚜 उपकरण",
"🚜 अवजारे",
null
],
"🚜 Smart Field Mode": [
"🚜 स्मार्ट खेत मोड",
"🚜 स्मार्ट शेत मोड",
null
],
"Apne khet ki live location se aaj ka farming advice paayein": [
"अपने खेत की लाइव लोकेशन से आज की खेती सलाह पाएँ",
"तुमच्या शेताच्या लाइव्ह लोकेशनवरून आजचा शेती सल्ला मिळवा",
"Get today's farming advice from your field's live location"
],
"📍 Mera Khet Check Karo": [
"📍 मेरा खेत जाँचें",
"📍 माझे शेत तपासा",
"📍 Check My Field"
],
"⚠️ Better advice ke liye apna crop aur farm details profile me set karo.": [
"⚠️ बेहतर सलाह के लिए प्रोफ़ाइल में अपनी फसल और खेत का विवरण भरें।",
"⚠️ चांगल्या सल्ल्यासाठी प्रोफाइलमध्ये तुमचे पीक आणि शेताचा तपशील भरा.",
"⚠️ Set your crop and farm details in your profile for better advice."
],
"Abhi apne khet ki jaankari nahi li gayi": [
"अभी आपके खेत की जानकारी नहीं ली गई",
"अजून तुमच्या शेताची माहिती घेतलेली नाही",
"Your field details haven't been checked yet"
],
"Upar wala button dabao — hum tumhare khet ki location aur mausam check karenge": [
"ऊपर वाला बटन दबाएँ — हम आपके खेत की लोकेशन और मौसम जाँचेंगे",
"वरील बटण दाबा — आम्ही तुमच्या शेताचे ठिकाण आणि हवामान तपासू",
"Tap the button above — we'll check your field's location and weather"
],
"Location aur mausam check kar rahe hai...": [
"लोकेशन और मौसम जाँचा जा रहा है...",
"लोकेशन आणि हवामान तपासत आहे...",
"Checking location and weather..."
],
"Location nahi mil paayi": [
"लोकेशन नहीं मिल पाई",
"लोकेशन मिळू शकले नाही",
"Couldn't get your location"
],
"Browser me location permission allow karo, ya profile me farm location set karo.": [
"ब्राउज़र में लोकेशन की अनुमति दें, या प्रोफ़ाइल में खेत का स्थान सेट करें।",
"ब्राउझरमध्ये लोकेशनची परवानगी द्या, किंवा प्रोफाइलमध्ये शेताचे ठिकाण सेट करा.",
"Allow location permission in your browser, or set your farm location in your profile."
],
"Humidity": [
"नमी",
"आर्द्रता",
null
],
"Wind": [
"हवा",
"वारा",
null
],
"Field Location": [
"खेत का स्थान",
"शेताचे ठिकाण",
null
],
"⚠️ Ye AI-generated suggestions hai, weather forecast aur tumhare crop data par based. Guaranteed fact nahi hai — apni judgement aur local conditions bhi dhyan me rakho.": [
"⚠️ ये एआई द्वारा बनाए गए सुझाव हैं, जो मौसम पूर्वानुमान और आपकी फसल के डेटा पर आधारित हैं। पक्के तथ्य नहीं हैं — अपनी समझ और स्थानीय हालात भी ध्यान में रखें।",
"⚠️ हे एआयने तयार केलेले सुझाव आहेत, हवामान अंदाज आणि तुमच्या पिकाच्या डेटावर आधारित. ही खात्रीशीर तथ्ये नाहीत — तुमचा विवेक आणि स्थानिक परिस्थितीही लक्षात घ्या.",
"⚠️ These are AI-generated suggestions based on the weather forecast and your crop data. Not guaranteed facts — also use your own judgement and local conditions."
],
"🌱 Tumhari Farm Details": [
"🌱 आपके खेत का विवरण",
"🌱 तुमच्या शेताचा तपशील",
"🌱 Your Farm Details"
],
"💡 Farming Tips & Advice": [
"💡 खेती सुझाव और सलाह",
"💡 शेती टिप्स आणि सल्ला",
null
],
"Expert knowledge for every season — grow smarter every day": [
"हर मौसम के लिए विशेषज्ञ ज्ञान — रोज़ स्मार्ट बनें",
"प्रत्येक हंगामासाठी तज्ज्ञ ज्ञान — रोज अधिक हुशार व्हा",
null
],
"Expert Tips": [
"विशेषज्ञ सुझाव",
"तज्ज्ञ टिप्स",
null
],
"Categories": [
"श्रेणियाँ",
"प्रकार",
null
],
"Daily Tips": [
"रोज़ाना सुझाव",
"दैनंदिन टिप्स",
null
],
"AI Tip of the Day": [
"आज का एआई सुझाव",
"आजची एआय टिप",
null
],
"Powered by Gemini AI — refreshes every time": [
"Gemini एआई द्वारा — हर बार नया",
"Gemini एआय द्वारे — प्रत्येक वेळी नवीन",
null
],
"🔄 Get New Tip": [
"🔄 नया सुझाव पाएँ",
"🔄 नवीन टिप मिळवा",
null
],
"After wheat harvest in March-April, let the field rest briefly. Plant short-duration crops like Moong dal or Sunflower — this increases soil nitrogen and prepares it for the next season! 💚": [
"गेहूँ कटाई के बाद (मार्च-अप्रैल) खेत को थोड़ा आराम दें। मूँग दाल या सूरजमुखी जैसी कम अवधि की फसलें लगाएँ — इससे मिट्टी में नाइट्रोजन बढ़ता है और अगले मौसम के लिए तैयार होती है! 💚",
"गहू काढणीनंतर (मार्च-एप्रिल) शेताला थोडी विश्रांती द्या. मूग डाळ किंवा सूर्यफूल यांसारखी कमी कालावधीची पिके लावा — यामुळे जमिनीतील नायट्रोजन वाढतो आणि पुढील हंगामासाठी माती तयार होते! 💚",
null
],
"🌾 General": [
"🌾 सामान्य",
"🌾 सर्वसाधारण",
null
],
"☀️ Kharif": [
"☀️ खरीफ",
"☀️ खरीप",
null
],
"❄️ Rabi": [
"❄️ रबी",
"❄️ रब्बी",
null
],
"🌸 Zaid": [
"🌸 जायद",
"🌸 उन्हाळी",
null
],
"🌍 Soil Health": [
"🌍 मृदा स्वास्थ्य",
"🌍 मृदा आरोग्य",
null
],
"💧 Water": [
"💧 पानी",
"💧 पाणी",
null
],
"🐛 Pest Control": [
"🐛 कीट नियंत्रण",
"🐛 कीड नियंत्रण",
null
],
"🌤️ Weather Dashboard": [
"🌤️ मौसम डैशबोर्ड",
"🌤️ हवामान डॅशबोर्ड",
null
],
"Real-time weather data with AI-powered farming advice": [
"रियल-टाइम मौसम डेटा और एआई खेती सलाह",
"रिअल-टाइम हवामान डेटा आणि एआय शेती सल्ला",
null
],
"🔍 Search city... e.g. Pune, Mumbai, Delhi, Nagpur": [
"🔍 शहर खोजें... जैसे पुणे, मुंबई, दिल्ली, नागपुर",
"🔍 शहर शोधा... उदा. पुणे, मुंबई, दिल्ली, नागपूर",
null
],
"🔍 Get Weather": [
"🔍 मौसम देखें",
"🔍 हवामान पहा",
null
],
"📱 SMS Alert": [
"📱 एसएमएस अलर्ट",
"📱 एसएमएस अलर्ट",
null
],
"Fetching Weather Data...": [
"मौसम डेटा लाया जा रहा है...",
"हवामान डेटा आणत आहे...",
null
],
"Getting real-time data for your location": [
"आपके स्थान का रियल-टाइम डेटा लिया जा रहा है",
"तुमच्या ठिकाणाचा रिअल-टाइम डेटा घेत आहे",
null
],
"Search Your City": [
"अपना शहर खोजें",
"तुमचे शहर शोधा",
null
],
"Enter your city name above to get real-time weather and AI farming advice": [
"ऊपर शहर का नाम डालें और रियल-टाइम मौसम व एआई खेती सलाह पाएँ",
"वर शहराचे नाव टाका आणि रिअल-टाइम हवामान व एआय शेती सल्ला मिळवा",
null
],
"Feels like --°C": [
"महसूस --°C",
"जाणवते --°C",
null
],
"Wind Speed": [
"हवा की गति",
"वाऱ्याचा वेग",
null
],
"Visibility": [
"दृश्यता",
"दृश्यमानता",
null
],
"Pressure": [
"दबाव",
"दाब",
null
],
"Today's Farming Advice": [
"आज की खेती सलाह",
"आजचा शेती सल्ला",
null
],
"Rule-based tips from current weather and forecast": [
"मौजूदा मौसम और पूर्वानुमान से नियम-आधारित सुझाव",
"सध्याच्या हवामान आणि अंदाजावरून नियम-आधारित सूचना",
null
],
"💾 Save advisory": [
"💾 सलाह सेव करें",
"💾 सल्ला सेव्ह करा",
null
],
"📤 Share (WhatsApp)": [
"📤 शेयर (व्हाट्सऐप)",
"📤 शेअर (व्हॉट्सअ‍ॅप)",
null
],
"🔊 Listen": [
"🔊 सुनें",
"🔊 ऐका",
null
],
"Did you understand this advice?": [
"क्या आपको यह सलाह समझ आई?",
"तुम्हाला हा सल्ला समजला का?",
null
],
"👍 Yes": [
"👍 हाँ",
"👍 होय",
null
],
"5-Day Forecast": [
"5 दिन का पूर्वानुमान",
"5 दिवसांचा अंदाज",
null
],
"Plan your farming week ahead": [
"आने वाले खेती सप्ताह की योजना बनाएँ",
"येणाऱ्या शेती आठवड्याचे नियोजन करा",
null
],
"City not found! Please check the spelling — try: Pune, Mumbai, Delhi, Bangalore": [
"शहर नहीं मिला! कृपया स्पेलिंग जाँचें — आज़माएँ: पुणे, मुंबई, दिल्ली, बैंगलोर",
"शहर सापडले नाही! कृपया स्पेलिंग तपासा — वापरून पहा: पुणे, मुंबई, दिल्ली, बंगळूर",
null
],
"Please upload a plant photo first!": [
"कृपया पहले पौधे की फोटो अपलोड करें!",
"कृपया आधी वनस्पतीचा फोटो अपलोड करा!",
null
],
"🔴 High Severity": [
"🔴 गंभीरता: अधिक",
"🔴 तीव्रता: जास्त",
null
],
"🟡 Medium Severity": [
"🟡 गंभीरता: मध्यम",
"🟡 तीव्रता: मध्यम",
null
],
"🟢 Low Severity": [
"🟢 गंभीरता: कम",
"🟢 तीव्रता: कमी",
null
],
"✅ Confidence: High": [
"✅ भरोसा: अधिक",
"✅ विश्वास: जास्त",
null
],
"🟡 Confidence: Medium": [
"🟡 भरोसा: मध्यम",
"🟡 विश्वास: मध्यम",
null
],
"⚠️ Confidence: Low": [
"⚠️ भरोसा: कम",
"⚠️ विश्वास: कमी",
null
],
"Other possibilities:": [
"अन्य संभावनाएँ:",
"इतर शक्यता:",
null
],
"👨‍🌾 Please show this to a local agri expert / KVK.": [
"👨‍🌾 कृपया इसे स्थानीय कृषि विशेषज्ञ / केवीके को दिखाएँ।",
"👨‍🌾 कृपया हे स्थानिक कृषी तज्ज्ञ / केव्हीके यांना दाखवा.",
null
],
"👨‍🌾 Still worth a quick check with a local agri expert / KVK.": [
"👨‍🌾 फिर भी स्थानीय कृषि विशेषज्ञ / केवीके से एक बार जाँच करवाना ठीक रहेगा।",
"👨‍🌾 तरीही स्थानिक कृषी तज्ज्ञ / केव्हीके कडून एकदा तपासून घेणे योग्य ठरेल.",
null
],
"Preliminary result ready. Please confirm with an agri expert. 🔬": [
"शुरुआती नतीजा तैयार है। कृपया कृषि विशेषज्ञ से पुष्टि करें। 🔬",
"प्राथमिक निकाल तयार आहे. कृपया कृषी तज्ज्ञाकडून खात्री करा. 🔬",
null
],
"Error! Please try again.": [
"त्रुटि! कृपया दोबारा कोशिश करें।",
"त्रुटी! कृपया पुन्हा प्रयत्न करा.",
null
],
"Chat cleared! How can I help you? 😊": [
"चैट साफ़ हो गई! मैं कैसे मदद करूँ? 😊",
"चॅट साफ झाली! मी कशी मदत करू? 😊",
null
],
"Chat cleared!": [
"चैट साफ़ हो गई!",
"चॅट साफ झाली!",
null
],
"❌ Connection error! Please try again.": [
"❌ कनेक्शन त्रुटि! कृपया दोबारा कोशिश करें।",
"❌ कनेक्शन त्रुटी! कृपया पुन्हा प्रयत्न करा.",
null
],
"Sorry, no response!": [
"क्षमा करें, कोई जवाब नहीं मिला!",
"क्षमस्व, उत्तर मिळाले नाही!",
null
],
"🔊 Suno": [
"🔊 सुनें",
"🔊 ऐका",
null
],
"Listening... Speak now!": [
"सुन रहा हूँ... अब बोलें!",
"ऐकत आहे... आता बोला!",
null
],
"Voice not supported in this browser!": [
"इस ब्राउज़र में वॉइस सपोर्ट नहीं है!",
"या ब्राउझरमध्ये व्हॉइस सपोर्ट नाही!",
null
],
"Language changed!": [
"भाषा बदल गई!",
"भाषा बदलली!",
null
]
};
  var IDX = { hi: 0, mr: 1, en: 2 };
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function lookup(s) {
    var e = DICT[norm(s)];
    if (!e) return null;
    var v = e[IDX[LANG]];
    return v || null;
  }
  window.tr = function (s) { var r = lookup(s); return r === null ? s : r; };
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  function tNode(n) {
    var v = n.nodeValue;
    if (!v || !v.trim()) return;
    var p = n.parentNode;
    if (p && SKIP[p.nodeName]) return;
    var r = lookup(v);
    if (r === null || r === norm(v)) return;
    var m = v.match(/^(\s*)[\s\S]*?(\s*)$/);
    n.nodeValue = m[1] + r + m[2];
  }
  var ATTRS = ['placeholder', 'title', 'aria-label'];
  function tAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute && el.getAttribute(ATTRS[i]);
      if (v) { var r = lookup(v); if (r !== null) el.setAttribute(ATTRS[i], r); }
    }
  }
  function walk(root) {
    if (root.nodeType === 3) { tNode(root); return; }
    if (root.nodeType !== 1) return;
    if (SKIP[root.nodeName]) return;
    tAttrs(root);
    var els = root.querySelectorAll('[placeholder],[title],[aria-label]');
    for (var i = 0; i < els.length; i++) tAttrs(els[i]);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), n;
    while ((n = tw.nextNode())) tNode(n);
  }
  function run() {
    document.documentElement.lang = LANG;
    walk(document.body);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.type === 'characterData') tNode(m.target);
        else if (m.type === 'attributes') tAttrs(m.target);
        else m.addedNodes.forEach(walk);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true,
                                attributes: true, attributeFilter: ['placeholder', 'title'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
