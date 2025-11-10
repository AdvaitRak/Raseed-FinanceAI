import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Avatar,
  Paper,
  Chip,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  Psychology,
  Send,
  Lightbulb,
  TrendingUp,
  AccountBalance,
  Savings,
  Timeline,
  QuestionAnswer,
} from '@mui/icons-material';

interface Message {
  id: number;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  "How can I improve my credit score?",
  "What's the best way to pay off my debt?",
  "Should I invest in stocks or bonds?",
  "How much should I save for retirement?",
  "What are some ways to reduce my expenses?",
  "Is it a good time to buy a house?",
];

const AIAdvisor: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'ai',
      content: "Hello! I'm your AI Financial Advisor. I've analyzed your financial data and I'm here to help you make better financial decisions. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        type: 'ai',
        content: getAIResponse(inputValue),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1500);

    setInputValue('');
  };

  const getAIResponse = (question: string): string => {
    const responses = {
      credit: "Based on your spending patterns, here are 3 ways to improve your credit score: 1) Pay your bills on time (35% of your score), 2) Keep credit utilization below 30% (currently at 45%), 3) Don't close old credit cards. I recommend paying down your credit card debt by ₹500 this month.",
      debt: "I see you have ₹3,200 in credit card debt. Using the avalanche method, focus on paying off your highest interest rate card first (19.99% APR). Based on your income, you can afford an extra ₹300/month toward debt. This will save you ₹1,200 in interest over 2 years.",
      investment: "Given your age and risk tolerance, I recommend a balanced portfolio: 70% stocks (index funds), 20% bonds, 10% international. You have ₹2,000 sitting in savings earning 0.5% - consider moving ₹1,500 to a diversified index fund for better long-term growth.",
      retirement: "You should save 10-15% of your income for retirement. Currently, you're saving 8%. Increase your 401(k) contribution by 2% to get full employer match - that's free money! At your current rate, you'll have ₹450k by retirement. Increasing to 12% gets you to ₹680k.",
      expenses: "I've identified ₹340/month in potential savings: Cancel unused subscriptions (₹45), reduce dining out by 30% (₹180), switch to a cheaper phone plan (₹25), and negotiate your car insurance (₹90). These changes won't significantly impact your lifestyle.",
      house: "Based on your income (₹62k) and current savings (₹8,500), you're not quite ready. You need 20% down payment plus 6 months expenses. I recommend saving ₹1,200/month for 18 months to reach your goal safely. Consider house-hacking or a smaller starter home.",
    };

    const lowerQuestion = question.toLowerCase();
    if (lowerQuestion.includes('credit')) return responses.credit;
    if (lowerQuestion.includes('debt')) return responses.debt;
    if (lowerQuestion.includes('invest')) return responses.investment;
    if (lowerQuestion.includes('retirement')) return responses.retirement;
    if (lowerQuestion.includes('expenses') || lowerQuestion.includes('reduce')) return responses.expenses;
    if (lowerQuestion.includes('house') || lowerQuestion.includes('home')) return responses.house;

    return "That's a great question! Based on your financial profile, I can provide personalized advice. Can you be more specific about what aspect of your finances you'd like help with? I have detailed insights about your spending, savings, investments, and debt management.";
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputValue(question);
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          AI Financial Advisor
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Get personalized financial advice powered by AI analysis of your financial data
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
        {/* Chat Section */}
        <Box sx={{ flex: '1 1 60%', minWidth: '300px' }}>
          <Card sx={{ height: '70vh', display: 'flex', flexDirection: 'column' }}>
            {/* Chat Messages */}
            <Box sx={{ flexGrow: 1, p: 3, overflowY: 'auto', maxHeight: 'calc(70vh - 120px)' }}>
              {messages.map((message) => (
                <Box
                  key={message.id}
                  sx={{
                    display: 'flex',
                    justifyContent: message.type === 'user' ? 'flex-end' : 'flex-start',
                    mb: 2,
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      maxWidth: '70%',
                      flexDirection: message.type === 'user' ? 'row-reverse' : 'row',
                    }}
                  >
                    <Avatar
                      sx={{
                        bgcolor: message.type === 'user' ? 'primary.main' : 'success.main',
                        width: 36,
                        height: 36,
                        mx: 1,
                        background: message.type === 'user' 
                          ? 'linear-gradient(135deg, hsl(215, 50%, 25%), hsl(215, 45%, 35%))'
                          : 'linear-gradient(135deg, hsl(142, 69%, 58%), hsl(142, 65%, 48%))',
                      }}
                    >
                      {message.type === 'user' ? '👤' : <Psychology />}
                    </Avatar>
                    <Paper
                      sx={{
                        p: 2,
                        bgcolor: message.type === 'user' ? 'primary.main' : 'background.paper',
                        color: message.type === 'user' ? 'white' : 'text.primary',
                        borderRadius: 2,
                        border: message.type === 'ai' ? '1px solid' : 'none',
                        borderColor: 'divider',
                      }}
                    >
                      <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                        {message.content}
                      </Typography>
                      <Typography 
                        variant="caption" 
                        sx={{ 
                          display: 'block', 
                          mt: 1, 
                          opacity: 0.7,
                          textAlign: message.type === 'user' ? 'right' : 'left'
                        }}
                      >
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </Typography>
                    </Paper>
                  </Box>
                </Box>
              ))}
            </Box>

            {/* Input Section */}
            <Box sx={{ p: 3, borderTop: '1px solid', borderColor: 'divider' }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  placeholder="Ask me anything about your finances..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                    },
                  }}
                />
                <Button
                  variant="contained"
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  sx={{
                    minWidth: 'auto',
                    px: 3,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, hsl(215, 50%, 25%), hsl(215, 45%, 35%))',
                  }}
                >
                  <Send />
                </Button>
              </Box>
            </Box>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 300px' }}>
          {/* Suggested Questions */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <QuestionAnswer sx={{ color: 'primary.main', mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Suggested Questions
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {suggestedQuestions.map((question, index) => (
                  <Chip
                    key={index}
                    label={question}
                    variant="outlined"
                    onClick={() => handleSuggestedQuestion(question)}
                    sx={{ 
                      justifyContent: 'flex-start',
                      height: 'auto',
                      py: 1,
                      '& .MuiChip-label': {
                        whiteSpace: 'normal',
                        textAlign: 'left',
                      },
                      cursor: 'pointer',
                      '&:hover': {
                        bgcolor: 'action.hover',
                      },
                    }}
                  />
                ))}
              </Box>
            </CardContent>
          </Card>

          {/* Quick Insights */}
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Lightbulb sx={{ color: 'warning.main', mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Quick Insights
                </Typography>
              </Box>
              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <TrendingUp sx={{ color: 'success.main', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Spending improved"
                    secondary="8% decrease this month"
                    primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 600 }}
                    secondaryTypographyProps={{ fontSize: '0.75rem' }}
                  />
                </ListItem>
                <Divider />
                
                <ListItem>
                  <ListItemIcon>
                    <AccountBalance sx={{ color: 'primary.main', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Emergency fund"
                    secondary="2.3 months coverage"
                    primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 600 }}
                    secondaryTypographyProps={{ fontSize: '0.75rem' }}
                  />
                </ListItem>
                <Divider />
                
                <ListItem>
                  <ListItemIcon>
                    <Savings sx={{ color: 'warning.main', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Savings rate"
                    secondary="Currently at 8%"
                    primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 600 }}
                    secondaryTypographyProps={{ fontSize: '0.75rem' }}
                  />
                </ListItem>
                <Divider />
                
                <ListItem>
                  <ListItemIcon>
                    <Timeline sx={{ color: 'info.main', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Investment potential"
                    secondary="₹2,000 in low-yield savings"
                    primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 600 }}
                    secondaryTypographyProps={{ fontSize: '0.75rem' }}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default AIAdvisor;