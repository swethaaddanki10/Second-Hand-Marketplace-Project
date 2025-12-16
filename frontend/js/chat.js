const ChatSystem = {
    conversations: JSON.parse(localStorage.getItem('conversations')) || [],
  
    init: function() {
      if (this.conversations.length === 0) {
        this.conversations = [
          {
            id: 'conv1',
            participants: ['buyer1', 'seller1'],
            productId: 'prod123',
            messages: [
              {
                sender: 'buyer1',
                text: 'Is this item still available?',
                timestamp: '2023-07-20T10:00:00Z'
              },
              {
                sender: 'seller1',
                text: 'Yes, it is available',
                timestamp: '2023-07-20T10:05:00Z'
              }
            ]
          }
        ];
        this.save();
      }
    },
  
    getUserConversations: function(username) {
      return this.conversations.filter(conv => 
        conv.participants.includes(username)
      );
    },
  
    addMessage: function(conversationId, sender, message) {
      const conv = this.conversations.find(c => c.id === conversationId);
      if (conv) {
        conv.messages.push({
          sender,
          text: message,
          timestamp: new Date().toISOString()
        });
        this.save();
      }
    },
  
    createConversation: function(participants, productId = null) {
      const newConv = {
        id: 'conv' + Date.now(),
        participants,
        productId,
        messages: []
      };
      this.conversations.push(newConv);
      this.save();
      return newConv.id;
    },
  
    save: function() {
      localStorage.setItem('conversations', JSON.stringify(this.conversations));
    }
  };