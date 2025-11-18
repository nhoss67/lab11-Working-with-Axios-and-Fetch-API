import React, { Component } from 'react';
import axios from 'axios';
import { Card, Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

class PersonList extends Component {
    state = {
        persons: []
    }

    componentDidMount() {
        axios.get(`https://randomuser.me/api/?results=10`)
            .then(res => {
                console.log(res.data);
                const persons = res.data.results;
                this.setState({ persons });
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                this.loadMockData();
            });
    }

    loadMockData() {
        const mockPersons = [
            {
                name: { title: 'Mr', first: 'John', last: 'Doe' },
                email: 'john.doe@example.com',
                phone: '(123) 456-7890',
                cell: '(555) 123-4567',
                location: { 
                    street: { number: 123, name: 'Main St' },
                    city: 'New York', 
                    state: 'NY',
                    country: 'USA',
                    postcode: '10001',
                    timezone: { description: 'Eastern Time (US & Canada)' }
                },
                dob: { date: '1993-05-15T00:00:00.000Z', age: 30 },
                registered: { date: '2015-03-20T00:00:00.000Z' },
                gender: 'male',
                picture: { large: 'https://randomuser.me/api/portraits/men/1.jpg' }
            },
            {
                name: { title: 'Ms', first: 'Jane', last: 'Smith' },
                email: 'jane.smith@example.com',
                phone: '(234) 567-8901',
                cell: '(555) 234-5678',
                location: { 
                    street: { number: 456, name: 'Oak Ave' },
                    city: 'Los Angeles', 
                    state: 'CA',
                    country: 'USA',
                    postcode: '90001',
                    timezone: { description: 'Pacific Time (US & Canada)' }
                },
                dob: { date: '1995-08-22T00:00:00.000Z', age: 28 },
                registered: { date: '2016-06-10T00:00:00.000Z' },
                gender: 'female',
                picture: { large: 'https://randomuser.me/api/portraits/women/2.jpg' }
            },
            {
                name: { title: 'Mr', first: 'Michael', last: 'Johnson' },
                email: 'michael.j@example.com',
                phone: '(345) 678-9012',
                cell: '(555) 345-6789',
                location: { 
                    street: { number: 789, name: 'Elm St' },
                    city: 'Chicago', 
                    state: 'IL',
                    country: 'USA',
                    postcode: '60601',
                    timezone: { description: 'Central Time (US & Canada)' }
                },
                dob: { date: '1988-12-10T00:00:00.000Z', age: 35 },
                registered: { date: '2014-01-15T00:00:00.000Z' },
                gender: 'male',
                picture: { large: 'https://randomuser.me/api/portraits/men/3.jpg' }
            },
            {
                name: { title: 'Mrs', first: 'Sarah', last: 'Williams' },
                email: 'sarah.w@example.com',
                phone: '(456) 789-0123',
                cell: '(555) 456-7890',
                location: { 
                    street: { number: 321, name: 'Pine Rd' },
                    city: 'Houston', 
                    state: 'TX',
                    country: 'USA',
                    postcode: '77001',
                    timezone: { description: 'Central Time (US & Canada)' }
                },
                dob: { date: '1991-03-25T00:00:00.000Z', age: 32 },
                registered: { date: '2013-09-05T00:00:00.000Z' },
                gender: 'female',
                picture: { large: 'https://randomuser.me/api/portraits/women/4.jpg' }
            },
            {
                name: { title: 'Mr', first: 'David', last: 'Brown' },
                email: 'david.brown@example.com',
                phone: '(567) 890-1234',
                cell: '(555) 567-8901',
                location: { 
                    street: { number: 654, name: 'Maple Dr' },
                    city: 'Phoenix', 
                    state: 'AZ',
                    country: 'USA',
                    postcode: '85001',
                    timezone: { description: 'Mountain Time (US & Canada)' }
                },
                dob: { date: '1994-07-18T00:00:00.000Z', age: 29 },
                registered: { date: '2017-04-12T00:00:00.000Z' },
                gender: 'male',
                picture: { large: 'https://randomuser.me/api/portraits/men/5.jpg' }
            },
            {
                name: { title: 'Ms', first: 'Emily', last: 'Davis' },
                email: 'emily.davis@example.com',
                phone: '(678) 901-2345',
                cell: '(555) 678-9012',
                location: { 
                    street: { number: 987, name: 'Cedar Ln' },
                    city: 'Philadelphia', 
                    state: 'PA',
                    country: 'USA',
                    postcode: '19101',
                    timezone: { description: 'Eastern Time (US & Canada)' }
                },
                dob: { date: '1996-11-30T00:00:00.000Z', age: 27 },
                registered: { date: '2018-02-28T00:00:00.000Z' },
                gender: 'female',
                picture: { large: 'https://randomuser.me/api/portraits/women/6.jpg' }
            },
            {
                name: { title: 'Mr', first: 'James', last: 'Miller' },
                email: 'james.miller@example.com',
                phone: '(789) 012-3456',
                cell: '(555) 789-0123',
                location: { 
                    street: { number: 147, name: 'Birch Way' },
                    city: 'San Antonio', 
                    state: 'TX',
                    country: 'USA',
                    postcode: '78201',
                    timezone: { description: 'Central Time (US & Canada)' }
                },
                dob: { date: '1990-04-08T00:00:00.000Z', age: 33 },
                registered: { date: '2012-11-20T00:00:00.000Z' },
                gender: 'male',
                picture: { large: 'https://randomuser.me/api/portraits/men/7.jpg' }
            },
            {
                name: { title: 'Mrs', first: 'Linda', last: 'Wilson' },
                email: 'linda.wilson@example.com',
                phone: '(890) 123-4567',
                cell: '(555) 890-1234',
                location: { 
                    street: { number: 258, name: 'Willow St' },
                    city: 'San Diego', 
                    state: 'CA',
                    country: 'USA',
                    postcode: '92101',
                    timezone: { description: 'Pacific Time (US & Canada)' }
                },
                dob: { date: '1992-09-14T00:00:00.000Z', age: 31 },
                registered: { date: '2014-07-07T00:00:00.000Z' },
                gender: 'female',
                picture: { large: 'https://randomuser.me/api/portraits/women/8.jpg' }
            },
            {
                name: { title: 'Mr', first: 'Robert', last: 'Moore' },
                email: 'robert.moore@example.com',
                phone: '(901) 234-5678',
                cell: '(555) 901-2345',
                location: { 
                    street: { number: 369, name: 'Spruce Ave' },
                    city: 'Dallas', 
                    state: 'TX',
                    country: 'USA',
                    postcode: '75201',
                    timezone: { description: 'Central Time (US & Canada)' }
                },
                dob: { date: '1987-06-05T00:00:00.000Z', age: 36 },
                registered: { date: '2011-12-15T00:00:00.000Z' },
                gender: 'male',
                picture: { large: 'https://randomuser.me/api/portraits/men/9.jpg' }
            },
            {
                name: { title: 'Ms', first: 'Patricia', last: 'Taylor' },
                email: 'patricia.taylor@example.com',
                phone: '(012) 345-6789',
                cell: '(555) 012-3456',
                location: { 
                    street: { number: 741, name: 'Ash Blvd' },
                    city: 'San Jose', 
                    state: 'CA',
                    country: 'USA',
                    postcode: '95101',
                    timezone: { description: 'Pacific Time (US & Canada)' }
                },
                dob: { date: '1997-02-19T00:00:00.000Z', age: 26 },
                registered: { date: '2019-05-30T00:00:00.000Z' },
                gender: 'female',
                picture: { large: 'https://randomuser.me/api/portraits/women/10.jpg' }
            }
        ];
        console.log('Using mock data');
        this.setState({ persons: mockPersons });
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });
    }

    render() {
        return (
            <Container className="mt-4">
                <h1 className="text-center mb-4">User List</h1>
                <Row>
                    {this.state.persons.map((person, index) => (
                        <Col md={4} key={index} className="mb-4">
                            <Card>
                                <Card.Img 
                                    variant="top" 
                                    src={person.picture.large} 
                                    alt={`${person.name.first} ${person.name.last}`}
                                />
                                <Card.Body>
                                    <Card.Title className="mb-3">
                                        {person.name.title} {person.name.first} {person.name.last}
                                    </Card.Title>
                                    <div className="user-details">
                                        <div className="user-info">
                                            <strong>User Name:</strong> {person.name.first.toLowerCase()}{person.name.last.toLowerCase()}-{person.dob.age}
                                        </div>
                                        <div className="user-info">
                                            <strong>Gender:</strong> {person.gender}
                                        </div>
                                        <div className="user-info">
                                            <strong>Time Zone Description:</strong> {person.location.timezone.description}
                                        </div>
                                        <div className="user-info">
                                            <strong>Address:</strong> {person.location.street.number} {person.location.street.name}, {person.location.city}, {person.location.state}, {person.location.country} {person.location.postcode}
                                        </div>
                                        <div className="user-info">
                                            <strong>Email:</strong> {person.email}
                                        </div>
                                        <div className="user-info">
                                            <strong>Birth Date and Age:</strong> {this.formatDate(person.dob.date)} ({person.dob.age})
                                        </div>
                                        <div className="user-info">
                                            <strong>Register Date:</strong> {this.formatDate(person.registered.date)}
                                        </div>
                                        <div className="user-info">
                                            <strong>Phone:</strong> {person.phone}
                                        </div>
                                        <div className="user-info">
                                            <strong>Cell:</strong> {person.cell}
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        );
    }
}

export default PersonList;
